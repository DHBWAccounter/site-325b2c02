import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ArchiveTimeline } from "@/components/archive-timeline";

const archiveData = [
  {
    month: "December 2025",
    articles: [
      {
        date: "Dec 9, 2025",
        title: "Bitcoin in 10vor10",
        href: "/bitcoin-association-switzerland/2014/01/14/bitcoin-in-10vor10",
      },
      {
        date: "Dec 9, 2025",
        title: "Marc Faber points readers to Bitcoin",
        href: "/bitcoin-association-switzerland/2014/06/04/marc-faber-points-readers-to-bitcoin",
      },
    ],
  },
  {
    month: "May 2025",
    articles: [
      {
        date: "May 31, 2025",
        title: "𝗦𝘁𝗮𝘁𝗲𝗺𝗲𝗻𝘁 𝗼𝗻 𝘁𝗵𝗲 𝟭𝟮-𝗣𝗼𝗶𝗻𝘁 𝗣𝗿𝗼𝗴𝗿𝗮𝗺 𝗳𝗼𝗿 𝗮 𝗙𝗼𝗿𝘄𝗮𝗿𝗱-𝗟𝗼𝗼𝗸𝗶𝗻𝗴 𝗗𝗶𝗴𝗶𝘁𝗮𝗹 𝗙𝗶𝗻𝗮𝗻𝗰𝗶𝗮𝗹 𝗖𝗲𝗻𝘁𝗲𝗿",
        href: "/bitcoin-association-switzerland/2025/12/8/-",
      },
    ],
  },
  {
    month: "February 2025",
    articles: [
      {
        date: "Feb 28, 2025",
        title: "Bitcoin Association Switzerland Welcomes the Federal Council's Endorsement of Enhanced Bitcoin Regulation",
        href: "/bitcoin-association-switzerland/2025/2/28/bitcoin-association-switzerland-welcomes-the-federal-councils-endorsement-of-enhanced-bitcoin-regulation",
      },
    ],
  },
  {
    month: "November 2024",
    articles: [
      {
        date: "Nov 13, 2024",
        title: "Bitcoin Association Switzerland appoints new board, sets bold vision for the future",
        href: "/bitcoin-association-switzerland/2025/12/8/bitcoin-association-switzerland-appoints-new-board-sets-bold-vision-for-the-future",
      },
    ],
  },
  {
    month: "October 2024",
    articles: [
      {
        date: "Oct 27, 2024",
        title: "Announcement from the Board of the Bitcoin Association Switzerland",
        href: "/bitcoin-association-switzerland/2025/12/8/announcement-from-the-board-of-the-bitcoin-association-switzerland",
      },
    ],
  },
  {
    month: "August 2022",
    articles: [
      {
        date: "Aug 10, 2022",
        title: "Prudential Treatment of Cryptoasset Exposures II",
        href: "/bitcoin-association-switzerland/2022/8/10/prudential-treatment-of-cryptoasset-exposures-ii",
      },
    ],
  },
  {
    month: "June 2021",
    articles: [
      {
        date: "Jun 27, 2021",
        title: "Prudential Treatment of Cryptoasset Exposures",
        href: "/bitcoin-association-switzerland/2021/7/3/comments-of-bitcoin-association-switzerland-on-the-draft-revised-vasp-guidance",
      },
    ],
  },
  {
    month: "April 2021",
    articles: [
      {
        date: "Apr 20, 2021",
        title: "Comments of Bitcoin Association Switzerland on the draft revised VASP Guidance",
        href: "/bitcoin-association-switzerland/2021/6/23/01ts1e8cggntafbag86wvwbztvudvh",
      },
    ],
  },
  {
    month: "June 2020",
    articles: [
      {
        date: "Jun 20, 2020",
        title: "Our Comment on the risk assessment for global Stablecoins of the G20's Financial Stability Board",
        href: "/bitcoin-association-switzerland/on-the-risk-assessment-for-global-stablecoins-of-the-g20s-financial-stability-board",
      },
    ],
  },
  {
    month: "April 2020",
    articles: [
      {
        date: "Apr 9, 2020",
        title: "Our Comment on GWV-FINMA adjustment for FinSA / FinIA",
        href: "/bitcoin-association-switzerland/2020/4/9/our-comment-on-gwv-finma-adjustment-for-finsa-finia",
      },
    ],
  },
  {
    month: "March 2020",
    articles: [
      {
        date: "Mar 13, 2020",
        title: "Our Comment on \"Designing a prudential treatment for cryptoassets\" of the Basel Committee on Banking Supervision",
        href: "/bitcoin-association-switzerland/our-comment-on-designing-a-prudential-treatment-for-cryptoassets-of-the-basel-committee-on-banking-supervision",
      },
    ],
  },
  {
    month: "December 2019",
    articles: [
      {
        date: "Dec 3, 2019",
        title: "Crypto Valley Association Issues Questionable Recommendations",
        href: "/bitcoin-association-switzerland/2019/12/3/crypto-valley-association-issues-questionable-recommendations",
      },
    ],
  },
  {
    month: "June 2019",
    articles: [
      {
        date: "Jun 27, 2019",
        title: "Our Comment on the Swiss Blockchain Law",
        href: "/bitcoin-association-switzerland/2019/6/27/our-comment-on-the-swiss-blockchain-law",
      },
    ],
  },
  {
    month: "December 2018",
    articles: [
      {
        date: "Dec 14, 2018",
        title: "On the Federal Council Report",
        href: "/bitcoin-association-switzerland/2018/12/14/on-the-federal-council-report",
      },
    ],
  },
  {
    month: "September 2018",
    articles: [
      {
        date: "Sep 26, 2018",
        title: "Is the Ethereum system a legal subject?",
        href: "/bitcoin-association-switzerland/2018/9/24/is-the-ethereum-system-a-legal-subject",
      },
    ],
  },
  {
    month: "June 2018",
    articles: [
      {
        date: "Jun 1, 2018",
        title: "Why storing Bitcoins for clients does not make you a bank",
        href: "/bitcoin-association-switzerland/2018/5/31/why-storing-bitcoins-for-clients-does-not-make-you-a-bank",
      },
    ],
  },
  {
    month: "May 2018",
    articles: [
      {
        date: "May 17, 2018",
        title: "Bitcoin Association Switzerland 2018: General Assembly",
        href: "/bitcoin-association-switzerland/2018/5/17/bitcoin-association-switzerland-2018-general-assembly",
      },
    ],
  },
  {
    month: "April 2018",
    articles: [
      {
        date: "Apr 19, 2018",
        title: "Better legal protection for clients of Bitcoin firms coming?",
        href: "/bitcoin-association-switzerland/2018/4/19/better-legal-protection-for-clients-of-bitcoin-firms-coming",
      },
    ],
  },
  {
    month: "March 2018",
    articles: [
      {
        date: "Mar 3, 2018",
        title: "The Latest Regulatory Threat",
        href: "/bitcoin-association-switzerland/2018/3/2/the-latest-regulatory-threat",
      },
    ],
  },
  {
    month: "October 2017",
    articles: [
      {
        date: "Oct 31, 2017",
        title: "Bitcoin Gold - Do we need it and if yes, how many?",
        href: "/bitcoin-association-switzerland/2017/10/30/bitcoin-gold-do-we-need-it-and-if-yes-how-many-s7kaj",
      },
      {
        date: "Oct 2, 2017",
        title: "Tone Vays Meetup in Zurich September 2017",
        href: "/bitcoin-association-switzerland/2017/9/13/tone-vays-meetup-in-zurich-september-2017",
      },
    ],
  },
  {
    month: "August 2017",
    articles: [
      {
        date: "Aug 9, 2017",
        title: "Self-made",
        href: "/bitcoin-association-switzerland/2017/8/8/lakeside-partners-joins-the-bitcoin-association-switzerland",
      },
    ],
  },
  {
    month: "July 2017",
    articles: [
      {
        date: "Jul 15, 2017",
        title: "Op Ed: Proof of Work, not Proof of Stake",
        href: "/bitcoin-association-switzerland/2017/7/14/proof-of-work-not-proof-of-stake",
      },
    ],
  },
  {
    month: "June 2017",
    articles: [
      {
        date: "Jun 10, 2017",
        title: "How to participate in the local Bitcoin community",
        href: "/bitcoin-association-switzerland/2017/5/10/how-to-join-the-community",
      },
    ],
  },
  {
    month: "May 2017",
    articles: [
      {
        date: "May 15, 2017",
        title: "Our Regulatory Comment on the new Fintech-Regulation",
        href: "/bitcoin-association-switzerland/2017/5/7/stellungnahme-der-bitcoin-association-switzerland-zur-neuen-fintech-regulierung",
      },
      {
        date: "May 14, 2017",
        title: "Alexis Roussel, CEO of Bity SA, warns about centralized money advertised as Crypto Currency on Swiss TV",
        href: "/bitcoin-association-switzerland/2017/5/5/alexis-roussel-warns-about-centralized-money-advertised-as-crypto-currency-on-swiss-tv",
      },
      {
        date: "May 13, 2017",
        title: "Welcoming new board members",
        href: "/bitcoin-association-switzerland/2017/4/27/welcoming-new-board-members",
      },
    ],
  },
  {
    month: "August 2016",
    articles: [
      {
        date: "Aug 5, 2016",
        title: "FinTech Made in Switzerland",
        href: "/bitcoin-association-switzerland/2016/08/05/fintech-made-in-switzerland",
      },
    ],
  },
  {
    month: "June 2016",
    articles: [
      {
        date: "Jun 20, 2016",
        title: "Swiss Move to Reduce Blockchain Regulation",
        href: "/bitcoin-association-switzerland/2016/06/20/swiss-parliamentary-motion-to-reduce-blockchain-regulation",
      },
    ],
  },
  {
    month: "December 2014",
    articles: [
      {
        date: "Dec 5, 2014",
        title: "Talk at SIPUG day",
        href: "/bitcoin-association-switzerland/2014/12/05/talk-at-sipug-day",
      },
    ],
  },
  {
    month: "June 2014",
    articles: [
      {
        date: "Jun 25, 2014",
        title: "Federal Council report: No special regulation needed",
        href: "/bitcoin-association-switzerland/2014/06/25/federal-council-report-no-special-regulation-needed",
      },
      {
        date: "Jun 15, 2014",
        title: "Miner's \"luck smoothing\" excuse does not hold up to scrutiny",
        href: "/bitcoin-association-switzerland/2014/06/15/miners-luck-smoothing-excuse-does-not-hold-up-to-scrutiny",
      },
    ],
  },
  {
    month: "May 2014",
    articles: [
      {
        date: "May 7, 2014",
        title: "Finma comments on Bitcoin",
        href: "/bitcoin-association-switzerland/2014/05/07/finma-comments-on-bitcoin",
      },
    ],
  },
  {
    month: "February 2014",
    articles: [
      {
        date: "Feb 25, 2014",
        title: "The MtGox debacle would not have happened in a free market",
        href: "/bitcoin-association-switzerland/2014/02/25/the-mtgox-debacle-would-not-have-happened-in-a-free-market",
      },
      {
        date: "Feb 17, 2014",
        title: "General Assembly 2014",
        href: "/bitcoin-association-switzerland/2014/02/17/general-assembly-2014",
      },
    ],
  },
  {
    month: "December 2013",
    articles: [
      {
        date: "Dec 4, 2013",
        title: "Bitcoin in Echo der Zeit",
        href: "/bitcoin-association-switzerland/2013/12/04/bitcoin-in-echo-der-zeit",
      },
    ],
  },
  {
    month: "November 2013",
    articles: [
      {
        date: "Nov 8, 2013",
        title: "General Discussion Meetup",
        href: "/bitcoin-association-switzerland/2013/11/08/general-discussion-meetup",
      },
      {
        date: "Nov 7, 2013",
        title: "Bitcoin on RTS and Euronews",
        href: "/bitcoin-association-switzerland/2013/11/07/bitcoin-on-rts-and-euronews",
      },
    ],
  },
];

export default function ArchivePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="mb-8">
              <ol className="flex items-center gap-2 text-sm text-foreground/60">
                <li>
                  <a href="/" className="hover:text-primary transition-colors">
                    Home
                  </a>
                </li>
                <li className="text-foreground/40">/</li>
                <li>
                  <a href="/bitcoin-association-switzerland" className="hover:text-primary transition-colors">
                    News
                  </a>
                </li>
                <li className="text-foreground/40">/</li>
                <li className="text-primary font-medium">Archive</li>
              </ol>
            </nav>

            {/* Title */}
            <div className="max-w-3xl">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-6">
                <span className="text-gradient">Archive</span>
              </h1>
              <p className="text-lg text-foreground/60 leading-relaxed">
                Explore our complete history of publications, regulatory comments, and community updates spanning over a decade of Bitcoin advocacy in Switzerland.
              </p>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <ArchiveTimeline archiveData={archiveData} />
      </main>
      <Footer />
    </div>
  );
}
