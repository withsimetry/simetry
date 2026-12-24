import {
  A,
  card,
  List,
  Mail,
  P,
  Questions,
  Section,
  Table,
} from "../../_components/blocks";
import { lastUpdated, operator } from "../operator";
import type { DocumentPage } from "../types";

const emergency = [
  {
    country: "Indonesia",
    lines: [
      ["Kecemasan", "112"],
      ["Polis", "110"],
      ["SAPA, keganasan terhadap wanita dan kanak-kanak", "129"],
    ],
  },
  {
    country: "Singapura",
    lines: [
      ["Polis", "999"],
      ["SMS polis, jika tidak boleh bercakap", "70999"],
      ["Antikeganasan dan gangguan seksual", "1800 777 0000"],
    ],
  },
  {
    country: "Malaysia",
    lines: [
      ["Kecemasan", "999"],
      ["Talian Kasih", "15999"],
      ["Talian Kasih melalui WhatsApp", "019 261 5999"],
    ],
  },
  {
    country: "Australia",
    lines: [
      ["Kecemasan", "000"],
      ["1800RESPECT", "1800 737 732"],
      ["1800RESPECT melalui SMS", "0458 737 732"],
    ],
  },
];

export const support: DocumentPage = {
  title: "Bantuan",
  description:
    "Bantuan untuk log masuk, profil, match, rancangan, keahlian, akaun anda dan kekal selamat.",
  lead: "Bantuan tentang akaun anda, dan apa yang perlu dibuat jika sesuatu atau seseorang membuat anda rasa tidak selamat.",
  status: `Kemas kini terakhir ${lastUpdated.ms}. Simetry belum dilancarkan, jadi anda belum boleh mendaftar atau memuat turunnya.`,
  top: (
    <section
      id="emergency"
      aria-labelledby="emergency-title"
      className={`${card} scroll-mt-8 p-6`}
    >
      <h2
        id="emergency-title"
        className="mb-2 text-[22px] leading-[1.2] max-[767px]:text-[20px]"
      >
        Dalam bahaya sekarang? Dapatkan bantuan dahulu
      </h2>
      <P>
        Simetry bukan perkhidmatan kecemasan dan tidak boleh menghantar sesiapa
        kepada anda. Nombor-nombor ini dikendalikan pihak lain.
      </P>
      <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-6 p-0 max-[767px]:grid-cols-1">
        {emergency.map(({ country, lines }) => (
          <li key={country} className="border-t border-divider pt-4">
            <h3 className="m-0 mb-3 text-base">{country}</h3>
            <dl className="m-0 grid gap-3">
              {lines.map(([name, number]) => (
                <div key={name}>
                  <dt className="text-sm text-foreground-muted">{name}</dt>
                  <dd className="m-0 text-[20px] leading-tight">
                    {/* A tap calls, except for the SMS and chat numbers. */}
                    {/(SMS|WhatsApp)/.test(name) ? (
                      number
                    ) : (
                      <a href={`tel:${number.replaceAll(" ", "")}`}>{number}</a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  ),
  contents: [
    ["unsafe", "Rasa tidak selamat"],
    ["sign-in", "Log masuk"],
    ["profile", "Profil dan keterlihatan"],
    ["matching", "Like, match dan sembang"],
    ["friends", "Rancangan Friends"],
    ["membership", "Plus dan Prime"],
    ["account", "Akaun dan data"],
    ["contact", "Hubungi kami"],
  ],
  body: (
    <>
      <Section id="unsafe" title="Rasa tidak selamat dengan seseorang">
        <List
          ordered
          items={[
            "Jika anda dalam bahaya, hubungi salah satu nombor di atas.",
            "Ambil tangkapan skrin profil dan sembang itu. Buat ini dahulu: menyekat atau unmatch akan membuang sembang daripada telefon anda.",
            "Laporkan dia: buka profilnya, sembang anda atau rancangan itu, ketik bendera dan pilih sebab.",
            "Sekat dia dari tempat yang sama, supaya anda berdua tidak nampak satu sama lain lagi.",
            "Beritahu seseorang yang anda percaya. Universiti anda mungkin juga ada khidmat kaunseling atau keselamatan pelajar.",
          ]}
        />
        <Questions
          items={[
            {
              question: "Seseorang meminta wang daripada saya",
              answer: (
                <P>
                  Jangan hantar apa-apa, termasuk untuk kecemasan, tiket atau
                  pelaburan. Jika sudah terhantar, hubungi bank atau
                  perkhidmatan pembayaran anda serta-merta, buat laporan polis
                  dan laporkan akaun itu di Simetry.
                </P>
              ),
            },
            {
              question: "Seseorang mengugut untuk menyebarkan gambar saya",
              answer: (
                <P>
                  Jangan bayar dan jangan hantar apa-apa lagi. Berhenti
                  membalas, simpan bukti, laporkan akaun itu dan hubungi polis.
                  Di Australia, eSafety Commissioner juga boleh membantu
                  memadamkan imej di{" "}
                  <A href="https://www.esafety.gov.au/report">
                    esafety.gov.au/report
                  </A>
                  .
                </P>
              ),
            },
            {
              question: "Sesuatu berlaku semasa kami berjumpa",
              answer: (
                <P>
                  Itu bukan salah anda. Pergi ke tempat selamat dan dapatkan
                  bantuan. Selepas serangan seksual, jika boleh jumpa doktor
                  atau polis sebelum mandi atau menukar pakaian, walaupun anda
                  masih boleh mendapatkan bantuan pada bila-bila masa selepas
                  itu. Kemudian laporkan orang itu kepada kami apabila anda
                  sudah bersedia.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="sign-in" title="Log masuk dan pengesahan">
        <Questions
          items={[
            {
              question: "Kod saya tidak sampai",
              answer: (
                <P>
                  Semak alamat e-mel dan folder spam. Anda boleh minta kod
                  baharu selepas 60 saat. Ada had kod sehari, jadi jika sudah
                  banyak kali meminta, cuba lagi esok.
                </P>
              ),
            },
            {
              question: "Kod saya tidak diterima",
              answer: (
                <P>
                  Satu kod sah selama 10 minit dan boleh dicuba lima kali. Minta
                  yang baharu dan gunakan e-mel terkini.
                </P>
              ),
            },
            {
              question: "Bolehkah saya guna e-mel peribadi?",
              answer: (
                <P>
                  Boleh, untuk log masuk. Date, Friends dan sembang hanya dibuka
                  selepas anda mengesahkan e-mel universiti. Jika log masuk
                  dengan e-mel universiti, ia disahkan terus.
                </P>
              ),
            },
            {
              question: "Universiti saya tiada dalam senarai",
              answer: (
                <P>
                  Pada skrin pengesahan kampus, minta universiti anda
                  ditambahkan. Kami hanya meminta nama dan domain e-melnya.
                </P>
              ),
            },
            {
              question: "Kenapa saya diminta log masuk semula?",
              answer: (
                <P>
                  Satu log masuk sah selama tujuh hari. Selepas itu kami hantar
                  kod baharu.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="profile" title="Profil dan keterlihatan">
        <Questions
          items={[
            {
              question: "Kenapa tiada sesiapa nampak profil saya?",
              answer: (
                <List
                  items={[
                    "Profil perlu disiapkan, dengan sekurang-kurangnya satu gambar.",
                    "“Aktifkan Date” dan “Paparkan saya di Date” perlu dihidupkan dalam Tetapan.",
                    "Mod inkognito hanya memaparkan anda kepada orang yang anda sudah like.",
                    "Moderator mungkin telah menyembunyikan profil anda. Hubungi kami jika anda rasa itu satu kesilapan.",
                  ]}
                />
              ),
            },
            {
              question: "Bagaimana mahu berehat daripada Date?",
              answer: (
                <P>
                  Buka Profil, kemudian Tetapan, dan matikan “Paparkan saya di
                  Date”. Match anda kekal dan masih boleh melihat anda.
                </P>
              ),
            },
            {
              question: "Siapa nampak agama dan pandangan politik saya?",
              answer: (
                <P>
                  Hanya anda. Lihat{" "}
                  <A href="/privacy#visibility">notis privasi</A> untuk
                  mengetahui apa yang orang lain boleh lihat.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="matching" title="Like, match dan sembang">
        <Questions
          items={[
            {
              question: "Berapa like yang saya dapat?",
              answer: (
                <P>
                  Ahli percuma dapat 10 like sehari, diperbaharui pada tengah
                  malam waktu Jakarta (UTC+7). Melangkau tidak dihadkan. Plus
                  dan Prime mempunyai like tanpa had.
                </P>
              ),
            },
            {
              question: "Kenapa saya nampak pelajar universiti lain?",
              answer: (
                <P>
                  Date memaparkan pelajar yang sepadan dari mana-mana universiti
                  di Simetry, bukan hanya universiti anda.
                </P>
              ),
            },
            {
              question: "Apa beza unmatch dan sekat?",
              answer: (
                <P>
                  Unmatch membuang sembang untuk anda berdua. Sekat juga
                  menghalang anda berdua daripada nampak satu sama lain di
                  mana-mana di Simetry. Tiada siapa diberitahu.
                </P>
              ),
            },
            {
              question: "Bolehkah sekatan dibatalkan?",
              answer: (
                <P>
                  Boleh, di Tetapan, Orang disekat. Match yang sudah tamat tidak
                  akan kembali.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="friends" title="Rancangan Friends">
        <Questions
          items={[
            {
              question: "Berapa rancangan dan permintaan yang saya boleh ada?",
              answer: (
                <P>
                  Ahli percuma boleh ada 2 rancangan aktif serentak, Plus dan
                  Prime 10. Anda boleh minta menyertai sehingga 10 rancangan
                  sehari.
                </P>
              ),
            },
            {
              question:
                "Bagaimana mahu keluar daripada rancangan atau mengeluarkan seseorang?",
              answer: (
                <P>
                  Buka rancangan itu. Ahli boleh keluar atau menarik balik
                  permintaan, dan hos boleh mengeluarkan seseorang.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="membership" title="Plus dan Prime">
        <Table
          columns={["Pelan", "Tambahannya"]}
          rows={[
            [
              "Plus",
              "Like tanpa had, lebih banyak penapis, lihat siapa suka anda, rewind langkauan terakhir, sehingga 10 rancangan aktif.",
            ],
            [
              "Prime",
              "Semua dalam Plus, analisis gambar, like dan permintaan sertai dipaparkan dahulu, serta mod inkognito.",
            ],
          ]}
        />
        <Questions
          items={[
            {
              question: "Bagaimana pembaharuan dan pembatalan berfungsi?",
              answer: (
                <P>
                  Keahlian diperbaharui secara automatik sehingga anda
                  membatalkannya dalam tetapan langganan App Store. Harga dan
                  tempoh dipaparkan sebelum anda membeli.
                </P>
              ),
            },
            {
              question: "Pembelian saya tidak dipaparkan",
              answer: (
                <P>
                  Buka skrin keahlian dan ketik “Pulihkan pembelian”. Jika masih
                  tiada, hubungi kami dengan tarikh pembelian. Jangan
                  sekali-kali hantar butiran kad.
                </P>
              ),
            },
            {
              question: "Bolehkah saya dapatkan bayaran balik?",
              answer: (
                <P>
                  Pembayaran diurus oleh Apple, jadi buat permintaan kepada
                  Apple di{" "}
                  <A href="https://reportaproblem.apple.com">
                    reportaproblem.apple.com
                  </A>
                  . Ini tidak mengehadkan hak anda di bawah undang-undang
                  pengguna.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="account" title="Akaun dan data">
        <Questions
          items={[
            {
              id: "delete",
              question: "Bagaimana mahu memadam akaun saya?",
              answer: (
                <>
                  <P>
                    Batalkan dahulu langganan Plus atau Prime dalam tetapan App
                    Store. Memadam akaun tidak membatalkannya. Kemudian buka
                    Profil, Tetapan, Padam akaun.
                  </P>
                  <P>
                    Profil, gambar, match dan mesej anda dibuang terus.
                    Sebahagian rekod keselamatan disimpan selama dua tahun.{" "}
                    <A href="/privacy#retention">Lihat apa yang disimpan.</A>
                  </P>
                </>
              ),
            },
            {
              question:
                "Saya tidak boleh buka app. Bolehkah anda padamkan untuk saya?",
              answer: (
                <P>
                  Boleh.{" "}
                  {operator.privacyEmail ? (
                    <>
                      E-mel <Mail address={operator.privacyEmail} /> daripada
                      alamat e-mel Simetry anda dan minta kami memadam akaun
                      anda.
                    </>
                  ) : (
                    "Alamat untuk permintaan ini akan diterbitkan di sini sebelum app dibuka. Hantar daripada alamat e-mel Simetry anda."
                  )}
                </P>
              ),
            },
            {
              question:
                "Bagaimana mahu mendapat salinan data saya, atau membetulkannya?",
              answer: (
                <P>
                  Kebanyakan perkara boleh diubah dalam app. Untuk salinan atau
                  hal lain,{" "}
                  {operator.privacyEmail ? (
                    <>
                      e-mel <Mail address={operator.privacyEmail} />.
                    </>
                  ) : (
                    "alamatnya akan diterbitkan di sini sebelum app dibuka."
                  )}{" "}
                  Lihat <A href="/privacy#rights">hak anda</A>.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="contact" title="Hubungi kami">
        <P>
          {operator.supportEmail ? (
            <>
              E-mel <Mail address={operator.supportEmail} />.
              {operator.replyDays > 0 &&
                ` Kami membalas dalam ${operator.replyDays} hari bekerja.`}{" "}
              Beritahu kami e-mel yang anda guna untuk log masuk, model telefon
              anda dan apa yang berlaku.
            </>
          ) : (
            "Alamat e-mel bantuan kami akan diterbitkan di sini sebelum app dibuka."
          )}{" "}
          Jangan sekali-kali hantar kod, kata laluan atau butiran kad.
        </P>
        {operator.generalEmail && (
          <P>
            Untuk hal lain, e-mel <Mail address={operator.generalEmail} />.
          </P>
        )}
        <P>
          Untuk melaporkan ahli, guna bendera dalam app: ia memberitahu kami
          akaun mana yang anda maksudkan. Lihat{" "}
          <A href="/terms">garis panduan komuniti</A>.
        </P>
      </Section>
    </>
  ),
};
