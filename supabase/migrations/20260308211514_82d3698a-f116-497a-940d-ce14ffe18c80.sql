
-- Fix all SELECT policies to be PERMISSIVE (default) instead of RESTRICTIVE

-- CHEFS
DROP POLICY IF EXISTS "Anyone can read chefs" ON public.chefs;
CREATE POLICY "Anyone can read chefs" ON public.chefs FOR SELECT TO anon, authenticated USING (true);

-- MENU CATEGORIES
DROP POLICY IF EXISTS "Anyone can read menu categories" ON public.menu_categories;
CREATE POLICY "Anyone can read menu categories" ON public.menu_categories FOR SELECT TO anon, authenticated USING (true);

-- MENU ITEMS
DROP POLICY IF EXISTS "Anyone can read menu items" ON public.menu_items;
CREATE POLICY "Anyone can read menu items" ON public.menu_items FOR SELECT TO anon, authenticated USING (true);

-- ORDERS
DROP POLICY IF EXISTS "Anyone can read orders" ON public.orders;
CREATE POLICY "Anyone can read orders" ON public.orders FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Anyone can place orders" ON public.orders;
CREATE POLICY "Anyone can place orders" ON public.orders FOR INSERT TO anon, authenticated WITH CHECK (true);

-- REVIEWS
DROP POLICY IF EXISTS "Anyone can read reviews" ON public.reviews;
CREATE POLICY "Anyone can read reviews" ON public.reviews FOR SELECT TO anon, authenticated USING (true);
