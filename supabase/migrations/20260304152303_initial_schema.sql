BEGIN;

-- Create Enums
CREATE TYPE user_role AS ENUM ('customer', 'worker', 'admin');
CREATE TYPE worker_status AS ENUM ('available', 'busy', 'offline');
CREATE TYPE booking_status AS ENUM ('pending', 'assigned', 'in_progress', 'completed', 'cancelled');

-- Create Tables
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    name TEXT,
    phone TEXT,
    email TEXT,
    role user_role DEFAULT 'customer',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.zones (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    center_lat DOUBLE PRECISION NOT NULL,
    center_lng DOUBLE PRECISION NOT NULL,
    radius_km DOUBLE PRECISION NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.services (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    base_price DECIMAL NOT NULL,
    estimated_duration INTEGER NOT NULL, -- in minutes
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.customer_profiles (
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE PRIMARY KEY,
    default_address TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION
);

CREATE TABLE public.worker_profiles (
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE PRIMARY KEY,
    service_categories TEXT[], -- Array of categories they can handle
    rating DECIMAL DEFAULT 0,
    completed_jobs INTEGER DEFAULT 0,
    verification_status BOOLEAN DEFAULT FALSE,
    current_status worker_status DEFAULT 'offline',
    current_lat DOUBLE PRECISION,
    current_lng DOUBLE PRECISION,
    zone_id UUID REFERENCES public.zones(id)
);

CREATE TABLE public.bookings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    customer_id UUID REFERENCES public.profiles(id) NOT NULL,
    worker_id UUID REFERENCES public.profiles(id),
    service_id UUID REFERENCES public.services(id) NOT NULL,
    status booking_status DEFAULT 'pending',
    booking_time TIMESTAMPTZ DEFAULT NOW(),
    scheduled_time TIMESTAMPTZ,
    location_lat DOUBLE PRECISION NOT NULL,
    location_lng DOUBLE PRECISION NOT NULL,
    location_address TEXT,
    price DECIMAL NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.booking_status_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
    status booking_status NOT NULL,
    timestamp TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.ratings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    review TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.payments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE,
    amount DECIMAL NOT NULL,
    payment_status TEXT NOT NULL, -- 'pending', 'paid', 'failed'
    payment_method TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.worker_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.zones ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Customers can view own profile." ON public.customer_profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Customers can update own profile." ON public.customer_profiles FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Workers can view own profile." ON public.worker_profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Workers can update own profile." ON public.worker_profiles FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Bookings viewable by involved parties." ON public.bookings FOR SELECT USING (auth.uid() = customer_id OR auth.uid() = worker_id);
CREATE POLICY "Customers can create bookings." ON public.bookings FOR INSERT WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Services are viewable by everyone." ON public.services FOR SELECT USING (true);
CREATE POLICY "Zones are viewable by everyone." ON public.zones FOR SELECT USING (true);

-- Triggers for profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email, role)
  VALUES (new.id, new.raw_user_meta_data->>'name', new.email, (new.raw_user_meta_data->>'role')::user_role);
  
  IF (new.raw_user_meta_data->>'role' = 'customer') THEN
    INSERT INTO public.customer_profiles (user_id) VALUES (new.id);
  ELSIF (new.raw_user_meta_data->>'role' = 'worker') THEN
    INSERT INTO public.worker_profiles (user_id) VALUES (new.id);
  END IF;
  
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

COMMIT;
