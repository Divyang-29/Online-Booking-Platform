import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <h2>Admin Panel</h2>

      <NavLink to="/admin">Dashboard</NavLink>
      <NavLink to="/admin/blogs">Blogs</NavLink>
      <NavLink to="/admin/services">Services</NavLink>
      <NavLink to="/admin/staff">Staff</NavLink>
      <NavLink to="/admin/faqs">FAQs</NavLink>
      <NavLink to="/admin/destinations">Destinations</NavLink>
      <NavLink to="/admin/testimonials">Testimonials</NavLink>
      <NavLink to="/admin/privacy">Privacy Policy</NavLink>
      <NavLink to="/admin/terms">Terms & Conditions</NavLink>
    </aside>
  );
}
