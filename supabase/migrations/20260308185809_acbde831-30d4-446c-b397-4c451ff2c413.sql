
-- Create storage bucket for food images
INSERT INTO storage.buckets (id, name, public) VALUES ('food-images', 'food-images', true);

-- Create storage bucket for chef images
INSERT INTO storage.buckets (id, name, public) VALUES ('chef-images', 'chef-images', true);

-- Allow anyone to read food images
CREATE POLICY "Anyone can view food images" ON storage.objects FOR SELECT USING (bucket_id = 'food-images');

-- Allow admins to upload food images
CREATE POLICY "Admins can upload food images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'food-images' AND public.has_role(auth.uid(), 'admin'));

-- Allow admins to update food images
CREATE POLICY "Admins can update food images" ON storage.objects FOR UPDATE USING (bucket_id = 'food-images' AND public.has_role(auth.uid(), 'admin'));

-- Allow admins to delete food images
CREATE POLICY "Admins can delete food images" ON storage.objects FOR DELETE USING (bucket_id = 'food-images' AND public.has_role(auth.uid(), 'admin'));

-- Allow anyone to read chef images
CREATE POLICY "Anyone can view chef images" ON storage.objects FOR SELECT USING (bucket_id = 'chef-images');

-- Allow admins to upload chef images
CREATE POLICY "Admins can upload chef images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'chef-images' AND public.has_role(auth.uid(), 'admin'));

-- Allow admins to update chef images
CREATE POLICY "Admins can update chef images" ON storage.objects FOR UPDATE USING (bucket_id = 'chef-images' AND public.has_role(auth.uid(), 'admin'));

-- Allow admins to delete chef images
CREATE POLICY "Admins can delete chef images" ON storage.objects FOR DELETE USING (bucket_id = 'chef-images' AND public.has_role(auth.uid(), 'admin'));
