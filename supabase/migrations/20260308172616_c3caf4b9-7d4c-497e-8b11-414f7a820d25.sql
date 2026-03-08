
-- Fix: Drop restrictive SELECT policy and recreate as permissive
DROP POLICY IF EXISTS "Anyone can read chefs" ON public.chefs;
CREATE POLICY "Anyone can read chefs" ON public.chefs FOR SELECT USING (true);

-- Also fix other tables with same issue
DROP POLICY IF EXISTS "Anyone can read menu categories" ON public.menu_categories;
CREATE POLICY "Anyone can read menu categories" ON public.menu_categories FOR SELECT USING (true);

DROP POLICY IF EXISTS "Anyone can read menu items" ON public.menu_items;
CREATE POLICY "Anyone can read menu items" ON public.menu_items FOR SELECT USING (true);

DROP POLICY IF EXISTS "Anyone can read orders" ON public.orders;
CREATE POLICY "Anyone can read orders" ON public.orders FOR SELECT USING (true);

DROP POLICY IF EXISTS "Anyone can place orders" ON public.orders;
CREATE POLICY "Anyone can place orders" ON public.orders FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can read reviews" ON public.reviews;
CREATE POLICY "Anyone can read reviews" ON public.reviews FOR SELECT USING (true);
