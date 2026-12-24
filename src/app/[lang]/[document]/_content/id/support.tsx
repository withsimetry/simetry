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
      ["Darurat", "112"],
      ["Polisi", "110"],
      ["SAPA, kekerasan terhadap perempuan dan anak", "129"],
    ],
  },
  {
    country: "Singapura",
    lines: [
      ["Polisi", "999"],
      ["SMS polisi, kalau tidak bisa bicara", "70999"],
      ["Anti-kekerasan dan pelecehan seksual", "1800 777 0000"],
    ],
  },
  {
    country: "Malaysia",
    lines: [
      ["Darurat", "999"],
      ["Talian Kasih", "15999"],
      ["Talian Kasih lewat WhatsApp", "019 261 5999"],
    ],
  },
  {
    country: "Australia",
    lines: [
      ["Darurat", "000"],
      ["1800RESPECT", "1800 737 732"],
      ["1800RESPECT lewat SMS", "0458 737 732"],
    ],
  },
];

export const support: DocumentPage = {
  title: "Bantuan",
  description:
    "Bantuan untuk masuk, profil, match, rencana, keanggotaan, akunmu, dan menjaga keamanan.",
  lead: "Bantuan soal akunmu, dan yang perlu dilakukan kalau sesuatu atau seseorang membuatmu merasa tidak aman.",
  status: `Terakhir diperbarui ${lastUpdated.id}. Simetry belum diluncurkan, jadi kamu belum bisa mendaftar atau mengunduhnya.`,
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
        Sedang dalam bahaya? Cari pertolongan dulu
      </h2>
      <P>
        Simetry bukan layanan darurat dan tidak bisa mengirim siapa pun ke
        tempatmu. Nomor-nomor ini dikelola pihak lain.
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
    ["unsafe", "Merasa tidak aman"],
    ["sign-in", "Masuk"],
    ["profile", "Profil dan visibilitas"],
    ["matching", "Like, match, dan chat"],
    ["friends", "Rencana Friends"],
    ["membership", "Plus dan Prime"],
    ["account", "Akun dan data"],
    ["contact", "Hubungi kami"],
  ],
  body: (
    <>
      <Section id="unsafe" title="Merasa tidak aman dengan seseorang">
        <List
          ordered
          items={[
            "Kalau kamu dalam bahaya, hubungi salah satu nomor di atas.",
            "Ambil tangkapan layar profil dan chatnya. Lakukan ini dulu: memblokir atau unmatch akan menghapus chat dari HP-mu.",
            "Laporkan dia: buka profilnya, chat kalian, atau rencananya, ketuk bendera, lalu pilih alasan.",
            "Blokir dia dari tempat yang sama, supaya kalian tidak saling lihat lagi.",
            "Cerita ke orang yang kamu percaya. Kampusmu mungkin juga punya layanan konseling atau keamanan mahasiswa.",
          ]}
        />
        <Questions
          items={[
            {
              question: "Ada yang minta uang kepadaku",
              answer: (
                <P>
                  Jangan kirim apa pun, termasuk untuk keadaan darurat, tiket,
                  atau investasi. Kalau sudah telanjur, segera hubungi bank atau
                  layanan pembayaranmu, lapor polisi, dan laporkan akunnya di
                  Simetry.
                </P>
              ),
            },
            {
              question: "Ada yang mengancam akan menyebarkan fotoku",
              answer: (
                <P>
                  Jangan bayar dan jangan kirim apa pun lagi. Berhenti membalas,
                  simpan buktinya, laporkan akunnya, dan hubungi polisi. Di
                  Australia, eSafety Commissioner juga bisa membantu menghapus
                  gambar di{" "}
                  <A href="https://www.esafety.gov.au/report">
                    esafety.gov.au/report
                  </A>
                  .
                </P>
              ),
            },
            {
              question: "Terjadi sesuatu saat kami bertemu",
              answer: (
                <P>
                  Itu bukan salahmu. Pergi ke tempat aman dan cari pertolongan.
                  Setelah kekerasan seksual, kalau bisa temui dokter atau polisi
                  sebelum mandi atau ganti pakaian, meski kamu tetap bisa
                  mencari bantuan kapan saja sesudahnya. Lalu laporkan orangnya
                  ke kami saat kamu sudah sanggup.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="sign-in" title="Masuk dan verifikasi">
        <Questions
          items={[
            {
              question: "Kodeku tidak masuk",
              answer: (
                <P>
                  Cek alamat emailnya dan folder spam. Kamu bisa minta kode baru
                  setelah 60 detik. Ada batas jumlah kode per hari, jadi kalau
                  sudah berkali-kali meminta, coba lagi besok.
                </P>
              ),
            },
            {
              question: "Kodeku tidak diterima",
              answer: (
                <P>
                  Satu kode berlaku 10 menit dan bisa dicoba lima kali. Minta
                  yang baru dan pakai email paling akhir.
                </P>
              ),
            },
            {
              question: "Bisa pakai email pribadi?",
              answer: (
                <P>
                  Bisa, untuk masuk. Date, Friends, dan chat baru terbuka
                  setelah kamu memverifikasi email kampus. Kalau masuk dengan
                  email kampus, verifikasinya langsung selesai.
                </P>
              ),
            },
            {
              question: "Kampusku tidak ada di daftar",
              answer: (
                <P>
                  Di layar verifikasi kampus, ajukan kampusmu. Kami hanya
                  meminta nama dan domain emailnya.
                </P>
              ),
            },
            {
              question: "Kenapa aku diminta masuk lagi?",
              answer: (
                <P>
                  Sesi masuk berlaku tujuh hari. Setelah itu kami kirim kode
                  baru.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="profile" title="Profil dan visibilitas">
        <Questions
          items={[
            {
              question: "Kenapa tidak ada yang bisa melihat profilku?",
              answer: (
                <List
                  items={[
                    "Profil harus selesai dibuat, dengan minimal satu foto.",
                    "“Aktifkan Date” dan “Tampilkan aku di Date” harus menyala di Pengaturan.",
                    "Mode samaran hanya menampilkanmu kepada orang yang sudah kamu like.",
                    "Moderator mungkin menyembunyikan profilmu. Hubungi kami kalau menurutmu itu keliru.",
                  ]}
                />
              ),
            },
            {
              question: "Bagaimana cara berhenti dulu dari Date?",
              answer: (
                <P>
                  Buka Profil, lalu Pengaturan, dan matikan “Tampilkan aku di
                  Date”. Match kamu tetap ada dan masih bisa melihatmu.
                </P>
              ),
            },
            {
              question: "Siapa yang melihat agama dan pandangan politikku?",
              answer: (
                <P>
                  Hanya kamu. Lihat{" "}
                  <A href="/privacy#visibility">pemberitahuan privasi</A> untuk
                  tahu apa yang bisa dilihat orang lain.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="matching" title="Like, match, dan chat">
        <Questions
          items={[
            {
              question: "Berapa like yang kudapat?",
              answer: (
                <P>
                  Akun gratis dapat 10 like per hari, diperbarui tengah malam
                  waktu Jakarta (UTC+7). Melewati tidak dibatasi. Plus dan Prime
                  punya like tanpa batas.
                </P>
              ),
            },
            {
              question: "Kenapa aku melihat mahasiswa dari kampus lain?",
              answer: (
                <P>
                  Date menampilkan mahasiswa yang cocok dari kampus mana pun di
                  Simetry, tidak hanya kampusmu.
                </P>
              ),
            },
            {
              question: "Apa bedanya unmatch dan blokir?",
              answer: (
                <P>
                  Unmatch menghapus chat untuk kalian berdua. Blokir juga
                  membuat kalian tidak saling lihat di bagian mana pun di
                  Simetry. Tidak ada yang diberi tahu.
                </P>
              ),
            },
            {
              question: "Bisakah blokir dibatalkan?",
              answer: (
                <P>
                  Bisa, lewat Pengaturan, Akun diblokir. Match yang sudah
                  berakhir tidak kembali.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="friends" title="Rencana Friends">
        <Questions
          items={[
            {
              question: "Berapa rencana dan permintaan yang bisa kupunya?",
              answer: (
                <P>
                  Akun gratis bisa punya 2 rencana aktif sekaligus, Plus dan
                  Prime 10. Kamu bisa minta gabung ke maksimal 10 rencana per
                  hari.
                </P>
              ),
            },
            {
              question:
                "Bagaimana cara keluar dari rencana atau mengeluarkan orang?",
              answer: (
                <P>
                  Buka rencananya. Anggota bisa keluar atau menarik permintaan,
                  dan host bisa mengeluarkan orang.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="membership" title="Plus dan Prime">
        <Table
          columns={["Paket", "Tambahannya"]}
          rows={[
            [
              "Plus",
              "Like tanpa batas, filter lebih lengkap, lihat siapa yang suka kamu, rewind lewati terakhir, sampai 10 rencana aktif.",
            ],
            [
              "Prime",
              "Semua isi Plus, insight foto, like dan permintaan gabung tampil lebih dulu, serta mode samaran.",
            ],
          ]}
        />
        <Questions
          items={[
            {
              question: "Bagaimana perpanjangan dan pembatalannya?",
              answer: (
                <P>
                  Keanggotaan diperpanjang otomatis sampai kamu membatalkannya
                  di pengaturan langganan App Store. Harga dan durasinya
                  ditampilkan sebelum kamu membeli.
                </P>
              ),
            },
            {
              question: "Pembelianku tidak muncul",
              answer: (
                <P>
                  Buka layar keanggotaan dan ketuk “Pulihkan pembelian”. Kalau
                  masih tidak muncul, hubungi kami dengan tanggal pembeliannya.
                  Jangan pernah mengirim data kartu.
                </P>
              ),
            },
            {
              question: "Bisakah aku minta pengembalian dana?",
              answer: (
                <P>
                  Pembayaran ditangani Apple, jadi ajukan ke Apple di{" "}
                  <A href="https://reportaproblem.apple.com">
                    reportaproblem.apple.com
                  </A>
                  . Ini tidak membatasi hakmu berdasarkan hukum perlindungan
                  konsumen.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="account" title="Akun dan data">
        <Questions
          items={[
            {
              id: "delete",
              question: "Bagaimana cara menghapus akunku?",
              answer: (
                <>
                  <P>
                    Batalkan dulu langganan Plus atau Prime di pengaturan App
                    Store. Menghapus akun tidak membatalkannya. Lalu buka
                    Profil, Pengaturan, Hapus akun.
                  </P>
                  <P>
                    Profil, foto, match, dan pesanmu dihapus permanen. Sebagian
                    catatan keamanan disimpan selama dua tahun.{" "}
                    <A href="/privacy#retention">Lihat apa yang disimpan.</A>
                  </P>
                </>
              ),
            },
            {
              question:
                "Aku tidak bisa membuka app. Bisa tolong hapuskan akunku?",
              answer: (
                <P>
                  Bisa.{" "}
                  {operator.privacyEmail ? (
                    <>
                      Kirim email ke <Mail address={operator.privacyEmail} />{" "}
                      dari alamat email Simetry-mu dan minta kami menghapus
                      akunmu.
                    </>
                  ) : (
                    "Alamat untuk permintaan ini akan dicantumkan di sini sebelum app dibuka. Kirim dari alamat email Simetry-mu."
                  )}
                </P>
              ),
            },
            {
              question:
                "Bagaimana cara mendapat salinan dataku, atau mengoreksinya?",
              answer: (
                <P>
                  Sebagian besar bisa diubah di app. Untuk salinan atau
                  keperluan lain,{" "}
                  {operator.privacyEmail ? (
                    <>
                      kirim email ke <Mail address={operator.privacyEmail} />.
                    </>
                  ) : (
                    "alamatnya akan dicantumkan di sini sebelum app dibuka."
                  )}{" "}
                  Lihat <A href="/privacy#rights">hakmu</A>.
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
              Kirim email ke <Mail address={operator.supportEmail} />.
              {operator.replyDays > 0 &&
                ` Kami membalas dalam ${operator.replyDays} hari kerja.`}{" "}
              Sebutkan email yang kamu pakai untuk masuk, model HP-mu, dan apa
              yang terjadi.
            </>
          ) : (
            "Alamat email bantuan kami akan dicantumkan di sini sebelum app dibuka."
          )}{" "}
          Jangan pernah mengirim kode, kata sandi, atau data kartu.
        </P>
        {operator.generalEmail && (
          <P>
            Untuk hal lain, kirim email ke{" "}
            <Mail address={operator.generalEmail} />.
          </P>
        )}
        <P>
          Untuk melaporkan anggota, pakai bendera di app: kami jadi tahu persis
          akun mana yang kamu maksud. Lihat{" "}
          <A href="/terms">pedoman komunitas</A>.
        </P>
      </Section>
    </>
  ),
};
