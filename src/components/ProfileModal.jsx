import ActionButtons from "./ActionButtons";

const ProfileModal = ({ contact, onClose }) => {
  if (!contact) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">

      <div className="glass p-6 rounded-3xl text-center w-80 text-white relative">

        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-xl hover:text-red-400"
        >
          ✖
        </button>

        <img
          src={contact.image}
          className="w-24 h-24 mx-auto rounded-full ring-2 ring-purple-400"
        />

        <h2 className="text-xl mt-3 font-bold">{contact.name}</h2>

        <p className="text-gray-400 text-sm">{contact.department}</p>

        <div className="mt-3 text-sm space-y-1">
          <p>📱 {contact.phone}</p>
          <p>📅 Joined: {contact.joined}</p>
        </div>

        <ActionButtons contact={contact} />
      </div>
    </div>
  );
};

export default ProfileModal;