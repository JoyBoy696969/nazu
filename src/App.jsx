export default function RomanticSurpriseWebsite() { const memories = [ { title: "13 June - The Day We Met 💞", text: "Yaad Hai Jab Mene Jash Ke Server Par Tumhe SMP Ka Pucha Tha Or DM Me Bulaya Tha, Fir Tumhe Paradise Me Laya. Wo Taiga Biome Jaha Hum Spawn Hue The, Wo Mountain Ke Upar Village, Uske Pas Wale Mountain Par Castle... Wo Stairs Jo Humne Sath Me Banaye The... Kitna Dreamy Lag Raha Hai Sab...", }, { title: "15 March - The Day We Left The Past ❤️‍🩹", text: "Sab Kuch Messy Ho Rakha Tha, Tum Har Roj Rote Rehti Thi, Fir Humne Decide Kiya Past Ko Chhod Ke Aage Badhne Ka, Hamne Waha New Journy Start Kari Sable Grove Bana Ke, Us Time Bhi Bohot Se Up-Downs Aaye Par Humne Apni Journy Continue Rakhi, And We Learned To Enjoy The Present.", }, { title: "1 May - The Day Of Confession️", text: "30 April Ke Raat Ko Sab Dreamy Dreamy Lag Raha Tha, Tum Keh Rahi Thi Me Tumhara Dream Boy Hu, Muzhe Bhi Bohot Achha Lag Raha Tha Sab Kuch, Par 1 May Ko Dono Confused The, Dono Ke Dimag Me Tha Ye Rishta Kya Kehlata Hai... Fir Tumne Ye Baat Puch Hi Li, Me Bhi Pura Confused Tha, Then I Decided To Confess... Par Mere Mann Me Dar Tha Isse Sab Awkward Na Ban Jaye... But It Went Perfectly, Hum SMP Me Team Mates Se Soul Mates Kab Bane Pata Hi Nhi Chala...", }, ];

const reasons = [ "Your Smile ️😖✨", "Your Voice 😌✨", "Your Kindness 🌸✨", "Your Possessiveness 💝", "Your Heart 💗✨", "Your Nakhre 😝✨", ];

const gallery = [ "https://cdn.discordapp.com/attachments/1506775445507408064/1507790567705280644/IMG_20250517_210320_363.webp?ex=6a132ee4&is=6a11dd64&hm=dc556e277d2961cc8c904f679241b838f0c98e18f151b1ac407398d3d1a78b12&", "https://cdn.discordapp.com/attachments/1506775445507408064/1507790568019988651/Snapchat-1471739809.jpg?ex=6a132ee4&is=6a11dd64&hm=183928d2282f62281bd767c17e82e36090aca840ba9eab38da10fec666418f46&", "https://cdn.discordapp.com/attachments/1506775445507408064/1507790568653324328/Screenshot_2026-03-02-23-25-12-09_5c8300b655012b1930f2e0a7b81bf6a9.jpg?ex=6a132ee4&is=6a11dd64&hm=9a7b7fe9ba61ffaa045aa98ab3af07eeff0233e576e023f5bb8eb3e9c0d93777&", "https://cdn.discordapp.com/attachments/1506775445507408064/1507790569164771388/IMG_20251201_200339-1.jpg?ex=6a132ee5&is=6a11dd65&hm=da6c05f89c2e87861b73b4afa40fa6e732d9560cd37cb9994118280959567b35&", ];

return ( <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-pink-50 via-rose-50 to-pink-100 text-rose-900"> {/* Floating Background */} <div className="fixed inset-0 overflow-hidden pointer-events-none"> <div className="absolute top-10 left-10 h-32 w-32 rounded-full bg-pink-300/20 blur-3xl animate-pulse" /> <div className="absolute top-40 right-20 h-40 w-40 rounded-full bg-rose-300/20 blur-3xl animate-pulse" /> <div className="absolute bottom-20 left-1/3 h-52 w-52 rounded-full bg-pink-200/20 blur-3xl animate-pulse" />

{Array.from({ length: 20 }).map((_, i) => (
      <div
        key={i}
        className="absolute text-pink-300 animate-bounce"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${i * 0.3}s`,
          fontSize: `${12 + Math.random() * 20}px`,
        }}
      >
        💖
      </div>
    ))}
  </div>

  {/* HERO SECTION */}
  <section className="relative flex min-h-screen items-center justify-center px-6 text-center">
    <div className="max-w-3xl">
      <div className="mb-6 inline-flex rounded-full border border-pink-200 bg-white/50 px-5 py-2 backdrop-blur-md">
        <p className="text-sm font-medium text-rose-700">
          For My Pakhi 💝
        </p>
      </div>

      <h1 className="mb-6 text-6xl font-black leading-tight md:text-8xl">
        Welcome Wifey 😘
      </h1>

      <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-rose-700 md:text-2xl">
        You Made My Life Spacial Just By Existing
        So I Also Tried To Make Your Day Spacial 🥹
      </p>

      <button className="rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-10 py-4 text-lg font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-pink-300/50">
        Scroll Karo Jaaan 🙈
      </button>
    </div>
  </section>

  {/* TIMELINE */}
  <section className="relative px-6 py-28">
    <div className="mx-auto max-w-5xl">
      <div className="mb-20 text-center">
        <h2 className="mb-4 text-5xl font-black">Our Journy ️✨🥺</h2>
        <p className="text-lg text-rose-700">
          Some Best Days Of My Life - Ofcourse You're The Reason They're Best .
        </p>
      </div>

      <div className="space-y-10">
        {memories.map((memory, index) => (
          <div
            key={index}
            className="rounded-[32px] border border-white/40 bg-white/40 p-8 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-pink-200/50"
          >
            <h3 className="mb-3 text-3xl font-bold text-rose-800">
              {memory.title}
            </h3>

            <p className="text-lg leading-relaxed text-rose-700">
              {memory.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* REASONS */}
  <section className="relative px-6 py-28">
    <div className="mx-auto max-w-6xl">
      <div className="mb-20 text-center">
        <h2 className="mb-4 text-5xl font-black">
          Reasons I Love You 💖
        </h2>

        <p className="text-lg text-rose-700">
          There are way too many to count honestly.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, index) => (
          <div
            key={index}
            className="group rounded-[30px] border border-pink-100 bg-white/50 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:bg-white/70 hover:shadow-2xl"
          >
            <div className="mb-4 text-5xl transition-transform duration-300 group-hover:scale-110">
              💕
            </div>

            <h3 className="text-2xl font-bold text-rose-800">
              {reason}
            </h3>

            <p className="mt-3 leading-relaxed text-rose-700">
              
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* GALLERY */}
  <section className="relative px-6 py-28">
    <div className="mx-auto max-w-6xl">
      <div className="mb-20 text-center">
        <h2 className="mb-4 text-5xl font-black">Memory Gallery 💞</h2>

        <p className="text-lg text-rose-700">
          Tiny moments. Huge feelings.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {gallery.map((image, index) => (
          <div
            key={index}
            className="group overflow-hidden rounded-[32px] border-8 border-white bg-white p-3 shadow-2xl transition-all duration-300 hover:rotate-1 hover:scale-[1.02]"
          >
            <div className="overflow-hidden rounded-[24px]">
              <img
                src={image}
                alt="memory"
                className="h-[320px] w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <p className="p-4 text-center text-lg font-medium text-rose-700">
              
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* LOVE LETTER */}
  <section className="relative px-6 py-32">
    <div className="mx-auto max-w-4xl rounded-[40px] border border-white/40 bg-white/50 p-10 shadow-2xl backdrop-blur-2xl md:p-16">
      <div className="mb-10 text-center">
        <h2 className="mb-4 text-5xl font-black">A Letter For You ✨</h2>

        <p className="text-lg text-rose-700">
          Something I wanted you to know.
        </p>
      </div>

      <div className="space-y-6 text-lg leading-loose text-rose-800 md:text-xl">
        <p>
          I don’t think words will ever fully explain how much you mean to
          me, but I still wanted to try.
        </p>

        <p>
          Thank you for making my days brighter, my thoughts softer, and my
          life happier just by being part of it.
        </p>

        <p>
          The little things about you became my favorite things in the
          world.
        </p>

        <p>
          Your smile, your voice, your kindness, your presence… all of it
          somehow became home to me.
        </p>

        <p>
          I Know Abhi Hamare Bich Bohot Up-Downs Aa Rahe Hain, But I Promise Hum Dono Milkar Sari Problems Solve Karke Ek Ho Jayenge 🥺
          And Abhi Dono Ne Bohot Galtiya Kari Hain Manta Hu Par Dono Hi Ek Dusee Ko Maaf Karte Rahenge 🥹
        </p>
        <p>
          Tumhe Old Kunal Chahiye Tha Na Pakhi Ab Sachme Aa Chuka Hai Tumhara Real Hubby Sari Galtiya Bhulke New Start Karte Hain Na, Please Maaf Kardo Na Apne Hubby Ko In Dino Ke Liye 🥺
        </p>

        <p className="pt-6 text-right text-2xl font-bold text-rose-900">
          — Your Hubby 💖
        </p>
      </div>
    </div>
  </section>

  {/* FINAL SECTION */}
  <section className="relative flex min-h-[70vh] items-center justify-center px-6 py-24 text-center">
    <div className="max-w-3xl">
      <div className="mb-8 text-7xl">🌸</div>

      <h2 className="mb-6 text-5xl font-black md:text-7xl">
        Maybe Hum Perfect Couples Nhi Par Hum Spacial Couples Jarur Hain 🥹
      </h2>

      <p className="mb-10 text-lg leading-relaxed text-rose-700 md:text-2xl">
        Thank you for existing in my life. Every memory with you feels like
        something I never want to lose.
      </p>

      <button className="rounded-full bg-gradient-to-r from-rose-400 to-pink-500 px-10 py-4 text-lg font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-pink-300/50">
        Agar Maaf Kar Diya Ho To Pic Bhej Do Cute Si Malkin 🙈
      </button>
    </div>
  </section>
</div>

); }
