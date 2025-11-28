import { LinksCard } from "../components/links-cards";
import { NewLinkCard } from "../components/new-link-card";
import BrevlyLogo from "../assets/Logo.svg";

export function Home() {
  return (
    <div className="min-h-screen p-6" >
      <header className="max-w-6xl mx-auto mb-6">
        <div className="flex items-center gap-3 justify-center md:justify-start" >
          <img src={BrevlyLogo} alt="Brev.ly" className="w-28 h-auto md:w-24"/>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="bg-gray-100 p-8 rounded-lg md:col-span-1">
          <NewLinkCard />
        </div>
        <div className="bg-gray-100 p-8 rounded-lg md:col-span-2">
          <LinksCard />
        </div>
      </main>
    </div>
  )
}
