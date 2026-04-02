import { useState } from "react";
import contactsData from "./data/contacts";
import ContactGrid from "./components/ContactGrid";
import ProfileModal from "./components/ProfileModal";
import SearchBar from "./components/SearchBar";

function App() {
  const [contacts, setContacts] = useState(contactsData);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [showAllDepartments, setShowAllDepartments] = useState({});

  const toggleFavorite = (id) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, favorite: !c.favorite } : c))
    );
  };

  // Filter by search
  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // Group by department
  const groupedContacts = filteredContacts.reduce((acc, contact) => {
    if (!acc[contact.department]) acc[contact.department] = [];
    acc[contact.department].push(contact);
    return acc;
  }, {});

  const toggleShowMore = (dept) => {
    setShowAllDepartments((prev) => ({
      ...prev,
      [dept]: !prev[dept],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81] text-white p-4">
      <h1 className="text-center text-3xl font-bold mb-4">Contact App</h1>

      <div className="sticky top-0 bg-[#0f172a] z-10 pb-4">
        <SearchBar search={search} setSearch={setSearch} />
      </div>

      {Object.keys(groupedContacts).length === 0 && (
        <p className="text-center text-gray-300 mt-10">No contacts found.</p>
      )}

      {Object.entries(groupedContacts).map(([dept, contacts]) => {
        // Limit contacts shown to 4 unless toggled
        const isShowingAll = showAllDepartments[dept];
        const visibleContacts = isShowingAll ? contacts : contacts.slice(0, 4);

        return (
          <section key={dept} className="mb-10">
            <h2 className="text-purple-400 font-semibold text-xl mb-4">{dept}</h2>

            <ContactGrid
              contacts={visibleContacts}
              onOpenProfile={setSelected}
              toggleFavorite={toggleFavorite}
            />

            {contacts.length > 4 && (
              <div className="flex justify-center mt-3">
                <button
                  className="text-sm text-purple-300 hover:text-purple-500 underline"
                  onClick={() => toggleShowMore(dept)}
                >
                  {isShowingAll ? "Show Less" : `Show All (${contacts.length})`}
                </button>
              </div>
            )}
          </section>
        );
      })}

      <ProfileModal contact={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export default App;