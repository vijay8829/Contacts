const ContactCard = ({ contact, onOpenProfile, toggleFavorite }) => {
  const handleCall = () => {
    window.location.href = `tel:${contact.phone}`;
  };

  return (
    <div className="relative group rounded-2xl p-5 glass hover:scale-105 transform transition duration-300 cursor-pointer">
      {/* Glow background */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-30 blur-xl transition" />

      {/* Content */}
      <div className="relative flex flex-col items-center text-center">
        <div className="flex justify-between w-full items-center mb-3 px-2">
          <span className="text-xs text-gray-300">{contact.department}</span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(contact.id);
            }}
            aria-label={contact.favorite ? "Unfavorite" : "Favorite"}
            className="text-yellow-400 text-xl"
          >
            {contact.favorite ? "⭐" : "☆"}
          </button>
        </div>

        <img
          src={contact.image}
          alt={contact.name}
          onClick={handleCall}
          className="w-20 h-20 rounded-full ring-2 ring-white/30 group-hover:ring-purple-400 mb-3"
        />

        <p
          className="text-white font-semibold text-lg"
          onClick={() => onOpenProfile(contact)}
        >
          {contact.name}
        </p>

        <button
          onClick={() => onOpenProfile(contact)}
          className="mt-3 w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default ContactCard;