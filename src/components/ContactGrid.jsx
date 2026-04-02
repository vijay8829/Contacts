import ContactCard from "./ContactCard";

const ContactGrid = ({ contacts, onOpenProfile, toggleFavorite }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onOpenProfile={onOpenProfile}
          toggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
};

export default ContactGrid;