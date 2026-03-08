
-- Fix chefs policies
DROP POLICY IF EXISTS "Anyone can read chefs" ON public.chefs;
DROP POLICY IF EXISTS "Admins can insert chefs" ON public.chefs;
DROP POLICY IF EXISTS "Admins can update chefs" ON public.chefs;
DROP POLICY IF EXISTS "Admins can delete chefs" ON public.chefs;

CREATE POLICY "Anyone can read chefs" ON public.chefs FOR SELECT USING (true);
CREATE POLICY "Admins can insert chefs" ON public.chefs FOR INSERT TO authenticated WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can update chefs" ON public.chefs FOR UPDATE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can delete chefs" ON public.chefs FOR DELETE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

-- Fix menu_categories policies
DROP POLICY IF EXISTS "Anyone can read menu categories" ON public.menu_categories;
DROP POLICY IF EXISTS "Admins can insert menu categories" ON public.menu_categories;
DROP POLICY IF EXISTS "Admins can update menu categories" ON public.menu_categories;
DROP POLICY IF EXISTS "Admins can delete menu categories" ON public.menu_categories;

CREATE POLICY "Anyone can read menu categories" ON public.menu_categories FOR SELECT USING (true);
CREATE POLICY "Admins can insert menu categories" ON public.menu_categories FOR INSERT TO authenticated WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can update menu categories" ON public.menu_categories FOR UPDATE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can delete menu categories" ON public.menu_categories FOR DELETE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

-- Fix menu_items policies
DROP POLICY IF EXISTS "Anyone can read menu items" ON public.menu_items;
DROP POLICY IF EXISTS "Admins can insert menu items" ON public.menu_items;
DROP POLICY IF EXISTS "Admins can update menu items" ON public.menu_items;
DROP POLICY IF EXISTS "Admins can delete menu items" ON public.menu_items;

CREATE POLICY "Anyone can read menu items" ON public.menu_items FOR SELECT USING (true);
CREATE POLICY "Admins can insert menu items" ON public.menu_items FOR INSERT TO authenticated WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can update menu items" ON public.menu_items FOR UPDATE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can delete menu items" ON public.menu_items FOR DELETE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

-- Fix orders policies
DROP POLICY IF EXISTS "Anyone can read orders by id" ON public.orders;
DROP POLICY IF EXISTS "Anyone can place orders" ON public.orders;
DROP POLICY IF EXISTS "Admins can update orders" ON public.orders;
DROP POLICY IF EXISTS "Admins can delete orders" ON public.orders;

CREATE POLICY "Anyone can read orders" ON public.orders FOR SELECT USING (true);
CREATE POLICY "Anyone can place orders" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can update orders" ON public.orders FOR UPDATE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can delete orders" ON public.orders FOR DELETE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

-- Fix profiles policies
DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;

CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id);
