// src/App.jsx
import Card from './components/Card';
import './App.css';

const resources = [
  { id: 1, name: "Rising Communities", category: "Health", description: "South LA nonprofit focused on community health and violence prevention.", link: "https://risingcommunities.org" },
  { id: 2, name: "LA Metro Trip Planner", category: "Transit", description: "Plan car-free trips across Los Angeles using Metro bus and rail.", link: "https://www.metro.net" },
  { id: 3, name: "211 LA", category: "Social Services", description: "Connect to health and human services across LA County.", link: "https://211la.org" },
  { id: 4, name: "Hunger Action LA", category: "Food", description: "Resources to address food insecurity in underserved communities.", link: "#" },
  { id: 5, name: "Heal the Bay", category: "Environment", description: "Environmental nonprofit protecting coastal waters and communities.", link: "https://healthebay.org" },
  { id: 6, name: "LA Public Library", category: "Education", description: "Free access to books, internet, and community programs citywide.", link: "https://lapl.org" },
  { id: 7, name: "Community Health Councils", category: "Health", description: "Advocates for equitable health policy in South Los Angeles.", link: "#" },
  { id: 8, name: "My Brother's Keeper LA", category: "Youth", description: "Programs supporting young men of color in education and career.", link: "#" },
  { id: 9, name: "LA County Office of Education", category: "Education", description: "Resources for students, parents, and educators across the county.", link: "https://lacoe.edu" },
  { id: 10, name: "Watts Labor Community Action", category: "Housing", description: "Affordable housing and social services for Watts residents.", link: "#" },
];

function App() {
  return (
    <div className="app">
      <header>
        <h1>🌱 South LA Community Resources Board</h1>
        <p>Connecting residents to health, transit, education, and support services.</p>
      </header>
      <div className="card-grid">
        {resources.map(r => (
          <Card key={r.id} {...r} />
        ))}
      </div>
    </div>
  );
}

export default App;