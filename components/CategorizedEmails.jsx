const categoryConfig = {
  Important: { 
    color: "red", 
    icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
    gradient: "from-red-500 to-pink-500"
  },
  Promotions: { 
    color: "yellow", 
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    gradient: "from-yellow-500 to-orange-500"
  },
  Social: { 
    color: "blue", 
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
    gradient: "from-blue-500 to-cyan-500"
  },
  Marketing: { 
    color: "purple", 
    icon: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z",
    gradient: "from-purple-500 to-indigo-500"
  },
  Spam: { 
    color: "gray", 
    icon: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16",
    gradient: "from-gray-500 to-gray-600"
  },
  General: { 
    color: "green", 
    icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    gradient: "from-green-500 to-emerald-500"
  },
};

function CategoryCard({ category, emails }) {
  const config = categoryConfig[category];
  
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      <div className={`bg-gradient-to-r ${config.gradient} text-white px-4 py-3`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={config.icon} />
            </svg>
            <h3 className="font-bold text-lg">{category}</h3>
          </div>
          <span className="bg-white bg-opacity-30 px-3 py-1 rounded-full text-sm font-bold">
            {emails.length}
          </span>
        </div>
      </div>
      
      <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
        {emails.length === 0 ? (
          <div className="p-6 text-center text-gray-400 text-sm">
            No emails in this category
          </div>
        ) : (
          emails.map((email) => (
            <div key={email.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-3">
                <div className={`w-2 h-2 bg-${config.color}-500 rounded-full mt-2 flex-shrink-0`}></div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-gray-900 truncate">
                    {email.subject || "(no subject)"}
                  </h4>
                  <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                    <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="truncate">{email.from}</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2">{email.snippet}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default function CategorizedEmails({ classified }) {
  const grouped = (classified || []).reduce((acc, email) => {
    acc[email.category] = acc[email.category] || [];
    acc[email.category].push(email);
    return acc;
  }, {});

  const categories = ["Important", "Promotions", "Social", "Marketing", "Spam", "General"];
  const totalEmails = classified?.length || 0;

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg border border-indigo-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              Categorized Emails
            </h2>
            <p className="text-gray-600 text-sm mt-1">Your emails organized by AI</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-indigo-600">{totalEmails}</div>
            <div className="text-sm text-gray-500">Total Emails</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => (
          <CategoryCard
            key={category}
            category={category}
            emails={grouped[category] || []}
          />
        ))}
      </div>
    </div>
  );
}