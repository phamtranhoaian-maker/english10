/* Kết nối Supabase cho đăng nhập bằng tên đăng nhập + mã PIN.
   Lấy ở Supabase: Project Settings → API Keys
   - url:     Project URL, dạng https://xxxxxxxx.supabase.co
   - anonKey: khoá "publishable" (sb_publishable_...) hoặc "anon public". KHÔNG dán khoá secret / service_role.
   Để trống cả hai thì website chạy như cũ, không cần đăng nhập. */
window.E11_SUPABASE = {
  url: "",
  anonKey: ""
};
