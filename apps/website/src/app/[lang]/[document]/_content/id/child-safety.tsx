import { A, List, Mail, P, Section } from "../../_components/blocks";
import { lastUpdated, operator } from "../operator";
import type { DocumentPage } from "../types";

export const childSafety: DocumentPage = {
  title: "Standar keselamatan anak",
  description:
    "Standar Simetry melawan pelecehan dan eksploitasi seksual anak, cara melaporkannya, dan tindakan kami.",
  lead: "Simetry untuk orang dewasa. Kami tidak menoleransi pelecehan dan eksploitasi seksual anak (CSAE) dalam bentuk apa pun.",
  status: (
    <>
      Terakhir diperbarui {lastUpdated.id}. Standar ini berlaku untuk app
      Simetry: Uni Dating & Friends, aplikasi web, dan situs ini. Halaman ini
      terjemahan dari <A href="/en/child-safety">versi bahasa Inggris</A>.
    </>
  ),
  contents: [
    ["age", "Tidak ada yang di bawah 18"],
    ["banned", "Yang dilarang"],
    ["report", "Cara melapor"],
    ["action", "Tindakan kami"],
    ["contact", "Kontak"],
  ],
  body: (
    <>
      <Section id="age" title="Tidak ada yang di bawah 18">
        <P>
          Simetry hanya untuk mahasiswa berusia 18 tahun atau lebih. Kami
          menanyakan tanggal lahir saat akun dibuat, dan server kami menolak
          siapa pun yang berusia di bawah 18 tahun. Date, Friends, dan chat juga
          membutuhkan email kampus yang terverifikasi.
        </P>
        <P>
          Kalau kami mengetahui sebuah akun milik orang di bawah 18 tahun, kami
          menangguhkannya.
        </P>
      </Section>
      <Section id="banned" title="Yang dilarang">
        <P>
          Hal berikut tidak pernah boleh ada di Simetry, baik di foto, profil,
          pesan, rencana, maupun di tempat lain:
        </P>
        <List
          items={[
            "Materi pelecehan seksual anak (CSAM) dalam bentuk apa pun, termasuk gambar yang digambar, diedit, atau dibuat komputer.",
            "Apa pun yang menseksualisasi orang di bawah 18 tahun.",
            "Grooming: mendekati anak untuk tujuan seksual.",
            "Mengancam anak, atau meminta gambar seksual, uang, atau hal lain dari mereka dengan paksaan.",
            "Menawarkan, meminta, atau mengatur hubungan seks dengan anak, atau perdagangan anak.",
            "Menautkan, meminta, memuji, atau membagikan materi seperti itu, atau menjelaskan cara menemukannya.",
          ]}
        />
      </Section>
      <Section id="report" title="Cara melapor">
        <P>
          Di app, buka profil orangnya, chat kalian, atau rencananya, lalu ketuk
          ikon bendera. Pilih “Di bawah 18 tahun” atau “Konten tidak pantas”.
          Kamu tidak perlu keluar dari app, dan orangnya tidak diberi tahu.
        </P>
        <P>
          Kamu juga bisa menulis ke <Mail address={operator.supportEmail} />,
          baik kamu punya akun maupun tidak. Sebutkan nama di profilnya,
          kampusnya, dan apa yang kamu lihat. Tolong jangan kirimkan gambarnya
          kepada kami.
        </P>
        <P>
          Kalau ada anak yang sedang dalam bahaya, hubungi polisi dulu.{" "}
          <A href="/support#emergency">Nomor untuk tiap negara ada di sini.</A>{" "}
          Di Australia kamu juga bisa melapor ke eSafety Commissioner di{" "}
          <A href="https://www.esafety.gov.au/report">esafety.gov.au/report</A>.
        </P>
      </Section>
      <Section id="action" title="Tindakan kami">
        <P>
          Saat kami mengetahui adanya pelecehan atau eksploitasi seksual anak di
          Simetry, kami:
        </P>
        <List
          items={[
            "menghapus materinya dan menangguhkan akunnya;",
            "melaporkannya ke polisi atau pihak berwenang terkait, sesuai kewajiban hukum;",
            "menyimpan catatan yang dibutuhkan pihak berwenang, tidak lebih lama dari yang diizinkan hukum;",
            "mematuhi hukum perlindungan anak di negara tempat Simetry tersedia.",
          ]}
        />
        <P>
          Alat moderasi kami tidak menampilkan pesan pribadi dan kami tidak
          memindainya secara otomatis, jadi laporanmu penting.{" "}
          <A href="/privacy#visibility">Pemberitahuan privasi</A> menjelaskan
          apa yang bisa kami lihat.
        </P>
      </Section>
      <Section id="contact" title="Kontak">
        <P>
          Pertanyaan tentang standar ini, dari anggota, orang tua, pihak
          berwenang, atau toko aplikasi, bisa dikirim ke{" "}
          <Mail address={operator.supportEmail} />. Kami membalas dalam{" "}
          {operator.replyDays} hari kerja.
        </P>
      </Section>
    </>
  ),
};
