import {
  A,
  H3,
  Highlights,
  List,
  Mail,
  Note,
  P,
  Section,
} from "../../_components/blocks";
import { lastUpdated, operator } from "../operator";
import type { DocumentPage } from "../types";

export const community: DocumentPage = {
  title: "Pedoman komunitas",
  description:
    "Aturan yang disetujui semua orang di Simetry, apa yang dilarang, dan apa yang terjadi kalau aturan dilanggar.",
  lead: "Baik itu keren. Ini aturan untuk semua orang di Simetry, di Date, di chat, dan di rencana Friends.",
  status: (
    <>
      Terakhir diperbarui {lastUpdated.id}. Kamu menyetujui tiga janji di bawah
      ini di app sebelum membuat profil. Halaman ini terjemahan dari{" "}
      <A href="/en/terms">versi bahasa Inggris</A>.
    </>
  ),
  top: (
    <Highlights
      items={[
        {
          title: "Bersikap baik",
          body: "Perlakukan orang seperti kamu ingin diperlakukan. Melewati itu wajar; mengganggu tidak.",
        },
        {
          title: "Jadi diri sendiri",
          body: "Pakai fotomu sendiri dan jujur soal siapa kamu.",
        },
        {
          title: "Berani bicara",
          body: "Kamu bisa memblokir atau melaporkan siapa saja, kapan saja, dari profilnya atau chat kalian.",
        },
      ]}
    />
  ),
  contents: [
    ["who", "Siapa yang boleh gabung"],
    ["honest", "Jadi diri sendiri"],
    ["respect", "Hormat dan persetujuan"],
    ["not-allowed", "Yang dilarang"],
    ["privacy", "Privasi orang lain"],
    ["plans", "Rencana Friends"],
    ["first-meetings", "Bertemu langsung"],
    ["reporting", "Lapor dan blokir"],
    ["enforcement", "Apa yang terjadi selanjutnya"],
  ],
  body: (
    <>
      <Section id="who" title="Siapa yang boleh gabung">
        <List
          items={[
            "Kamu harus berusia 18 tahun atau lebih. Tidak ada pengecualian.",
            "Kamu harus mahasiswa dan memverifikasi email kampusmu sendiri untuk memakai Date, Friends, dan chat.",
            "Satu orang, satu akun. Jangan meminjamkan akun atau alamat email kampusmu kepada siapa pun.",
          ]}
        />
      </Section>

      <Section id="honest" title="Jadi diri sendiri">
        <List
          items={[
            "Pakai nama depanmu sendiri dan foto terbaru dirimu. Perjelas yang mana dirimu di foto.",
            "Jujur soal usia, gender, kampus, dan fakultasmu.",
            "Jangan berpura-pura menjadi orang lain, kampus, staf kampus, atau Simetry.",
            "Dilarang memakai akun palsu, hasil membeli, pinjaman, atau otomatis.",
          ]}
        />
      </Section>

      <Section id="respect" title="Hormat dan persetujuan">
        <P>
          Match artinya dua orang mau mengobrol. Itu bukan izin untuk hal lain.
        </P>
        <List
          items={[
            "Tanya dulu sebelum memindahkan obrolan ke tempat lain, meminta nomor, atau mengajak bertemu, dan terima jawabannya.",
            "Tidak dibalas itu juga jawaban. Jangan terus mengirim pesan.",
            "Persetujuan untuk apa pun yang bersifat seksual harus jelas dan tanpa paksaan, dan bisa dicabut kapan saja.",
            "Kalau seseorang unmatch atau memblokirmu, jangan mencarinya di tempat lain, lewat akun lain, atau lewat temannya.",
          ]}
        />
      </Section>

      <Section id="not-allowed" title="Yang dilarang">
        <H3>Kekerasan dan kebencian</H3>
        <List
          items={[
            "Pelecehan, perundungan, penguntitan, ancaman, atau mendorong kekerasan maupun menyakiti diri sendiri.",
            "Hinaan atau diskriminasi karena ras, etnis, agama, kebangsaan, gender, orientasi seksual, disabilitas, atau penampilan.",
          ]}
        />
        <H3>Konten seksual</H3>
        <List
          items={[
            "Ketelanjangan atau foto seksual eksplisit di profil dan sampul rencana.",
            "Foto, video, atau pesan seksual yang dikirim kepada orang yang tidak memintanya.",
            "Menyebarkan atau mengancam menyebarkan gambar intim siapa pun, termasuk memakainya untuk meminta uang atau gambar lain.",
            "Apa pun yang menseksualisasi atau melibatkan orang di bawah 18 tahun. Kami melaporkannya ke pihak berwenang.",
          ]}
        />
        <H3>Penipuan dan bisnis</H3>
        <List
          items={[
            "Meminta uang, hadiah, pinjaman, kata sandi, kode, atau data bank.",
            "Tawaran investasi atau kripto, layanan seksual berbayar, iklan, perekrutan, atau promosi akun lain.",
          ]}
        />
        <H3>Ilegal dan berbahaya</H3>
        <List
          items={[
            "Apa pun yang melanggar hukum di tempatmu, termasuk menjual narkoba atau senjata.",
            "Foto, kata-kata, atau berkas yang tidak berhak kamu pakai.",
            "Menyalin atau mengumpulkan informasi anggota lain, atau mencoba mengakali batas, blokir, atau langkah keamanan.",
          ]}
        />
      </Section>

      <Section id="privacy" title="Privasi orang lain">
        <List
          items={[
            "Jangan membagikan foto, pesan, kontak, atau keberadaan seseorang tanpa izinnya.",
            "Jangan membocorkan bahwa seseorang memakai Simetry, siapa yang dia like, atau orientasi seksualnya.",
            "Gambar match menampilkan kalian berdua. Tanya match-mu sebelum mengunggahnya.",
          ]}
        />
      </Section>

      <Section id="plans" title="Rencana Friends">
        <P>Rencana adalah untuk melakukan hal nyata bersama mahasiswa lain.</P>
        <List
          items={[
            "Jelaskan rencananya dengan jujur, termasuk kalau ada biaya.",
            "Jangan memakai rencana untuk berjualan, merekrut, atau mengumpulkan data orang.",
            "Host yang menentukan siapa yang ikut. Terima kalau ditolak.",
            "Grup chat mengikuti aturan yang sama dengan chat pribadi.",
            "Datang, atau keluar dari rencana supaya orang lain bisa menggantikanmu.",
          ]}
        />
      </Section>

      <Section id="first-meetings" title="Bertemu langsung">
        <P>
          Simetry mengecek bahwa seorang anggota bisa membaca email kampus.
          Simetry tidak memeriksa dokumen identitas atau catatan kriminal, dan
          tanda mahasiswa bukan jaminan bagaimana seseorang akan bersikap. Tetap
          hati-hati.
        </P>
        <List
          items={[
            "Bertemu di tempat umum, dan beri tahu teman ke mana kamu pergi dan dengan siapa.",
            "Atur sendiri cara berangkat dan pulangmu.",
            "Selalu jaga minuman dan barang bawaanmu.",
            "Jangan mengirim uang, meski alasannya terdengar mendesak.",
            "Kamu boleh berubah pikiran dan pergi kapan saja.",
          ]}
        />
        <Note>
          Sedang dalam bahaya? Hubungi layanan darurat dulu.{" "}
          <A href="/support#emergency">Nomor tiap negara ada di sini.</A>
        </Note>
      </Section>

      <Section id="reporting" title="Lapor dan blokir">
        <P>
          Buka profil orangnya, chat kalian, atau rencananya, lalu ketuk
          bendera. Alasannya: Pelecehan atau gangguan, Pura-pura jadi orang
          lain, Di bawah 18 tahun, Konten tidak pantas, dan Lainnya. Orangnya
          tidak diberi tahu bahwa kamu melaporkan atau memblokirnya.
        </P>
        <List
          items={[
            "Melapor berarti memberi tahu kami soal seseorang. Itu tidak memblokirnya.",
            "Memblokir berarti kalian tidak saling lihat lagi, dan match kalian berakhir.",
            "Laporan tidak melampirkan pesanmu, jadi simpan tangkapan layar kejadiannya. Ambil sebelum memblokir atau unmatch, karena chatnya hilang.",
            "Laporkan dengan jujur. Jangan memakai laporan untuk membalas dendam.",
          ]}
        />
      </Section>

      <Section id="enforcement" title="Apa yang terjadi selanjutnya">
        <P>
          Kalau laporan atau bukti lain menunjukkan ada aturan yang dilanggar,
          kami bisa menyembunyikan profil dari Date atau menangguhkan akun.
          Kasus serius bisa dilaporkan ke polisi atau pihak berwenang lain. Kami
          tidak wajib memperingatkanmu dulu kalau orang lain terancam.
        </P>
        <P>
          Menghapus akun lalu mendaftar lagi dengan alamat kampus yang sama
          tidak menghilangkan blokir atau status profil tersembunyi selama dua
          tahun.
        </P>
        <P>
          Kalau menurutmu keputusan soal akunmu keliru,{" "}
          {operator.supportEmail ? (
            <>
              kirim email ke <Mail address={operator.supportEmail} /> dari
              alamat email Simetry-mu dan jelaskan alasannya. Kami akan
              meninjaunya lagi.
            </>
          ) : (
            "kamu bisa meminta kami meninjaunya lagi. Alamat untuk itu akan dicantumkan di sini sebelum app dibuka."
          )}{" "}
          Cara kami mengelola informasimu ada di{" "}
          <A href="/privacy">pemberitahuan privasi</A>.
        </P>
      </Section>
    </>
  ),
};
