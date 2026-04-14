import {
  Bell,
  MoreVertical,
  Users,
  LayoutDashboard,
  BarChart2,
  FileText,
  Image,
  MessageSquare,
  Settings,
} from "lucide-react";

const users = [
  { name: "James Arthur", email: "jamesarthur@mail.com", role: "Author" },
  { name: "Robert Valio", email: "robertvalio@mail.com", role: "Contributor" },
  { name: "Hanna Masalan", email: "hannamasalan@mail.com", role: "Author" },
  { name: "Jack Harper", email: "jackharper@mail.com", role: "Author" },
  { name: "George Toen", email: "georgetoen@mail.com", role: "Contributor" },
  { name: "Anne Marlene", email: "annemarlene@mail.com", role: "Contributor" },
  { name: "Reece James", email: "reecejames@mail.com", role: "Author" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 to-blue-200 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl flex overflow-hidden">

        {/* Sidebar */}
        <div className="w-64 bg-gray-100 p-6">
          <h1 className="text-xl font-bold mb-8">DazShop</h1>

          <SidebarItem icon={<LayoutDashboard size={18} />} text="Dashboard" />
          <SidebarItem icon={<BarChart2 size={18} />} text="Analytics" />
          <SidebarItem icon={<FileText size={18} />} text="Post" />
          <SidebarItem icon={<FileText size={18} />} text="Pages" />
          <SidebarItem icon={<Image size={18} />} text="Media" />
          <SidebarItem icon={<MessageSquare size={18} />} text="Comments" />
          <SidebarItem icon={<Users size={18} />} text="Users" active />
          <SidebarItem icon={<Settings size={18} />} text="Settings" />
        </div>

        {/* Main */}
        <div className="flex-1 p-6">

          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Users</h2>

            <div className="flex items-center gap-4">
              <Bell />

              <div className="flex items-center gap-2">
                <img
                  src="https://i.pravatar.cc/40"
                  className="rounded-full"
                />
                <div>
                  <p className="text-sm font-medium">Alfred Singga</p>
                  <p className="text-xs text-gray-500">alfred@email.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs + Button */}
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-4 text-sm text-gray-500">
              <span className="font-semibold text-black">All (15)</span>
              <span>Mine (3)</span>
              <span>Pending (3)</span>
              <span>Approved (0)</span>
              <span>Spam (5)</span>
              <span>Trash (5)</span>
            </div>

            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">
              Invite
            </button>
          </div>

          {/* Table */}
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="grid grid-cols-2 text-gray-500 text-sm mb-3">
              <span>User</span>
              <span>Position</span>
            </div>

            {users.map((user, i) => (
              <div
                key={i}
                className="flex justify-between items-center py-3 border-t"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={`https://i.pravatar.cc/40?img=${i + 1}`}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <span className="text-gray-600">{user.role}</span>
                  <MoreVertical size={18} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarItem({ icon, text, active }) {
  return (
    <div
      className={`flex items-center gap-3 px-3 py-2 mb-2 rounded-lg cursor-pointer ${
        active ? "bg-blue-500 text-white" : "text-gray-600 hover:bg-gray-200"
      }`}
    >
      {icon}
      <span>{text}</span>
    </div>
  );
}