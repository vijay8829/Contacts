const ActionButtons = ({ contact }) => {
  return (
    <div className="flex flex-col gap-3 mt-4">
      <a
        href={`tel:${contact.phone}`}
        className="bg-green-500 text-white p-2 rounded-xl text-center"
      >
        📞 Call
      </a>

      <a
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        className="bg-green-600 text-white p-2 rounded-xl text-center"
      >
        💬 WhatsApp
      </a>

      <a
        href={`https://slack.com/app_redirect?channel=${contact.slack}`}
        target="_blank"
        className="bg-purple-500 text-white p-2 rounded-xl text-center"
      >
        💼 Slack
      </a>
    </div>
  );
};

export default ActionButtons;