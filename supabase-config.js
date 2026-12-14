/* Kết nối Supabase cho đăng nhập bằng tên đăng nhập + mã PIN.
   Dùng CHUNG project Supabase với web lớp 11; "site" tách riêng học sinh từng web.
   - url:     Project URL
   - anonKey: khoá "publishable" (sb_publishable_...). KHÔNG dán khoá secret / service_role.
   - site:    nhãn của web này ('e10' = lớp 10). Đừng đổi sau khi đã tạo học sinh. */
window.E11_SUPABASE = {
  url: "https://nejbzcbjuiuizxutcogr.supabase.co",
  anonKey: "sb_publishable_WmwOANuHLvyhz0F_9Y_ZKA_DAPXfNUF",
  site: "e10"
};
