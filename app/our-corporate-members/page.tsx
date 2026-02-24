import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MembersSection } from "@/components/members-section";
import { DonorsSection } from "@/components/donors-section";

export const metadata = {
  title: "Our Corporate Members — Bitcoin Association Switzerland",
  description: "Organizations supporting Bitcoin Association Switzerland through corporate membership and partnerships.",
};

export default function CorporateMembersPage() {
  const corporateMembers = [
    { name: "BitBox", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1596551209231-6DTNGQPKB6CHPIPF3GRS/02b+db-BitBox+margin+bkg-transparent.png?format=300w", url: "https://shiftcrypto.ch/" },
    { name: "Bitcoin Suisse", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1539339845417-XB6KMLWHKWCXKYOIDQLL/full_logo_new.png?format=300w", url: "https://www.bitcoinsuisse.com/" },
    { name: "Blockchain Source", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1728027563887-9D9OLHIZYI2BQQB4XUNH/logo-354x59.png?format=300w", url: "https://blockchainsource.ch/" },
    { name: "Crypto Finance", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1556548120132-FDRR0QNN1G4YMFDGJHJO/Crypto-Finance-logo.jpg?format=300w", url: "https://www.cryptofinance.ch/" },
    { name: "21 Analytics", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1594364557839-RTANLGKYTOHNW3W7DWNB/Logo.png?format=300w", url: "https://www.21analytics.ch/" },
    { name: "Tatoshi Services", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1727654250834-4V6KRLIF5N1AROCN4JT1/Logo+Tatoshi+Services.png?format=300w", url: "https://tatoshi-services.com/" },
    { name: "Apps With Love", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1624207019607-RBOKOAIK9P121899L034/Awl_Logo_17_black_rgb.png?format=100w", url: "https://appswithlove.com/" },
    { name: "Hodling", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1624369670385-FICD1IXHLKO0KISG37QF/hodling-logo.png?format=300w", url: "https://hodling.ch/" },
    { name: "Alephium", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1636130674575-E9EBWE86QJOH1R038Z47/image_2021-11-01_09-39-50.png?format=300w", url: "https://alephium.org/" },
    { name: "Aktionariat", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1636188901843-LKE49EDOBMHBW0NQLD2V/Aktionariat.jpg?format=300w", url: "https://aktionariat.com/" },
    { name: "21 Lectures", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1681299724574-ROJH85FPQ8DDD36W8MKJ/yellow_black.png?format=300w", url: "https://www.21lectures.com/" },
    { name: "InCore Bank", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1765804013568-ON3P0X10SFU43PP1GCK9/InC_Logotype_rgb-hex-1749C6_0724.jpg?format=300w", url: "https://incorebank.ch/" },
    { name: "Pocket", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1738872657909-DN85KSD3N76MHRTHKACR/pocket-light.png?format=300w", url: null },
    { name: "House of Satoshi", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1726920586590-25CR1IXKQRR83AL62VQG/HoS.jpg?format=300w", url: "https://www.house-of-satoshi.ch/" },
    { name: "Berglinde", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1726920800707-V2WQ0NY7MCAMG4F5W79I/Berglinde.jpg?format=300w", url: "https://www.berglinde.com/" },
    { name: "Infinity21", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1771766238083-70VZ6HFUKSBB481Z1GYQ/Infinity21_Logo.png?format=300w", url: "https://infinity21.com/" },
    { name: "Saynode", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1727568467135-P6HCSME3M25YDVSLY0BS/Logo+Saynode+B+transparent+%282%29.png?format=100w", url: "https://www.saynode.ch/" },
    { name: "Nym", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1728216316012-B4YYGCSVJ9I6K23GTI9R/nym_1200x630-2dfd28cf.png?format=300w", url: "https://nymtech.net/" },
    { name: "Zeus ATM", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1727568701020-HLH119V9BFJEPE1P3GM3/Zeus+Logo+ohne+Claim%403x.png?format=300w", url: "https://zeusatm.ch/" },
    { name: "Bitcoin Schweiz", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1727571196505-TICAF3KK9275JC9NJGRW/Logo+bitcoin-schweiz.ch.jpg?format=300w", url: "https://bitcoin-schweiz.ch/" },
    { name: "Lamassu", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1730642437107-NM6E7FDWMOGHSA5DJ1H9/logo-atms-colored-b-320px.png?format=300w", url: "https://lamassu.is/" },
    { name: "Scholarium", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1734428968346-05XILAMCMAT5R1B5GQ4C/scholarium-logo.png?format=300w", url: "http://scholarium.at/" },
    { name: "House of Test", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1734444147758-EDKRGTOED8C3F698QV1L/hot-logotype-black-rebels.png?format=300w", url: "https://www.houseoftest.ch/" },
    { name: "Relai", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1736800666643-VZ8Z4HLZQD4QEZN5FGMM/Relai_Julian+Liniger_.png?format=300w", url: "https://relai.app/" },
    { name: "Nakamochi", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1741777487636-80VAQDB2JONCFEZ3M4XW/nakamochi-logo-black.png?format=300w", url: "https://nakamochi.io/" },
    { name: "Bittr", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/55fed4e7-3b42-4487-8653-cf50ca3fe23c/bittr_logo_dark%402x.png?format=300w", url: "https://getbittr.com/" },
    { name: "Unita Finance", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1742910303034-A4PS8AGV0RLXQ0RU5EC7/unita.jpg?format=300w", url: "https://unitafinance.ch/" },
    { name: "NiceHash", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1744446762941-RQH7Y2A8OZXB8Z1ESJH9/logo_big_light.png?format=300w", url: "https://www.nicehash.com/" },
    { name: "Pandora Prime", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1752831944031-GC9P7Z15VHE0EPSRTKU5/logo.png?format=300w", url: "https://pandoraprime.ch/" },
    { name: "BitVault", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1755722769067-OPN83O8PS2ETJIW4LY2G/BitVault-logo_transparent.png?format=300w", url: "https://www.bitvault.sv/" },
  ];

  const partnerOrganizations = [
    { name: "University of Basel", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1520356559322-8UKNRYQO16Z2GTXPRAML/Uni-Basel.png?format=300w", url: "https://cif.unibas.ch/en/home/" },
    { name: "SICTIC", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1540280919184-RH9SE12KSTY2777PXEUT/sictic_logo.png?format=300w", url: "https://www.sictic.ch/" },
    { name: "Swiss Blockchain Federation", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1569996178809-N8448S1PPEBRDGJHT0E9/sbf.png?format=300w", url: "https://blockchainfederation.ch/" },
    { name: "Avalbit", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1505118506741-Y72G6ITZERNQ8UOVVZLZ/a.png?format=300w", url: "https://avalbit.org/" },
    { name: "Hayekianer", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1505118506913-WWZRVR2S1AD9U92L462X/hayek.png?format=300w", url: "https://hayekianer.ch/" },
    { name: "Swiss Finance Startups", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1505118506935-BS73Y360VY3M5S58P3UC/sfs.png?format=300w", url: "https://www.swissfinancestartups.com/" },
    { name: "Swiss Finance + Technology Association", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1506110586651-SVS7P6PJWLFNRMGH85OK/sfta-logo-tiny.png?format=300w", url: "https://swissfinte.ch/" },
    { name: "Blockchain for Europe", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1618314774016-HWBC7ALLQEVOIVV6IXOD/logo_B4E_titre_Plan+de+travail+1+%284%29.png?format=300w", url: "https://www.blockchain4europe.eu/" },
  ];

  const locationPartners = [
    { name: "TrustSquare", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1526644625552-BW81AAI2VT3SK71SIQPF/tr.jpg?format=300w", url: "https://www.trustsquare.ch/" },
    { name: "CV Labs", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1537969038775-2CPBS6A53NYZK5B0HW1Y/CV_Labs_Logo.png?format=300w", url: "https://www.cvlabs.com/" },
    { name: "Finance 2.0", logo: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1597070217402-M7RUREYX7Q9I7SLT7PVY/unnamed.jpg?format=300w", url: "https://finance20.ch/" },
  ];

  const donors = [
    { name: "Daniel Gutenberg", url: "http://www.gutenberg.ch/" },
    { name: "William Taborda", url: null },
    { name: "Andre Drommershausen", url: null },
    { name: "Thierry Fragniere", url: "https://thierryfragniere.ch/" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-32 pb-24">
        {/* Page Header */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-3xl opacity-50" />
          
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-foreground/50 mb-8">
              <a href="/" className="hover:text-primary transition-colors">Home</a>
              <span>/</span>
              <span className="text-foreground/70">membership</span>
              <span>/</span>
              <span className="text-primary font-medium">Our Corporate Members</span>
            </div>

            <div className="max-w-4xl">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-6">
                <span className="text-gradient">Corporate Members</span>
              </h1>
              <p className="text-lg sm:text-xl text-foreground/70 leading-relaxed max-w-3xl">
                The following organizations have chosen to support the work of the «Bitcoin Association Switzerland» (BAS) financially, through a corporate membership.
              </p>
              <p className="text-sm text-foreground/50 mt-4 italic">
                The listed organizations are not liable for any conduct or official messages of the BAS; nor is the BAS responsible for the conduct and/or business of the listed organizations.
              </p>
            </div>
          </div>
        </section>

        {/* Corporate Members Grid */}
        <MembersSection 
          members={corporateMembers} 
          className="py-16 lg:py-24"
        />

        {/* Partner Organizations */}
        <section className="relative py-16 lg:py-24">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mb-12">
              <h2 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-6">
                <span className="text-gradient">Partner Organisations</span>
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed max-w-3xl">
                The following organizations have chosen to support the work of the «Bitcoin Association Switzerland» (BAS) through various means and services, other than a corporate membership.
              </p>
              <p className="text-sm text-foreground/50 mt-4 italic">
                The listed organizations are not liable for any conduct or official messages of the BAS; nor is the BAS responsible for the conduct and/or business of the listed organizations.
              </p>
            </div>
            <MembersSection members={partnerOrganizations} variant="compact" />
          </div>
        </section>

        {/* Location Partners */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mb-12">
              <h2 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-6">
                <span className="text-gradient">Location Partners</span>
              </h2>
            </div>
            <MembersSection members={locationPartners} variant="featured" />
          </div>
        </section>

        {/* Generous Donors */}
        <DonorsSection donors={donors} />
      </main>

      <Footer />
    </div>
  );
}
