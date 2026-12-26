import {
  A,
  Highlights,
  List,
  Mail,
  P,
  Section,
} from "../../_components/blocks";
import { lastUpdated, operator } from "../operator";
import type { DocumentPage } from "../types";

export const terms: DocumentPage = {
  title: "Ketentuan layanan",
  description:
    "Perjanjian pemakaian Simetry: siapa yang boleh gabung, kontenmu, keanggotaan, keamanan, dan mengakhiri akun.",
  lead: "Perjanjian antara kamu dan Simetry saat kamu memakai app dan situs ini.",
  status: (
    <>
      Terakhir diperbarui {lastUpdated.id}. Simetry belum diluncurkan; ketentuan
      ini berlaku saat app dibuka. Halaman ini terjemahan dari{" "}
      <A href="/en/terms">versi bahasa Inggris</A>.
    </>
  ),
  top: (
    <Highlights
      items={[
        {
          title: "18 tahun ke atas, khusus mahasiswa",
          body: "Kamu perlu email kampusmu sendiri untuk memakai Date, Friends, dan chat.",
        },
        {
          title: "Keanggotaan diperpanjang otomatis",
          body: "Batalkan di pengaturan langganan App Store. Menghapus akun tidak membatalkan keanggotaan.",
        },
        {
          title: "Bertemu dengan hati-hati",
          body: "Kami tidak memeriksa dokumen identitas atau catatan kriminal.",
        },
        {
          title: "Keluar kapan saja",
          body: "Kamu bisa menghapus akunmu di app.",
        },
      ]}
    />
  ),
  contents: [
    ["about", "Tentang ketentuan ini"],
    ["join", "Siapa yang boleh memakai Simetry"],
    ["account", "Akunmu"],
    ["content", "Kontenmu"],
    ["rules", "Aturan"],
    ["safety", "Keamanan"],
    ["plans", "Rencana Friends"],
    ["memberships", "Plus dan Prime"],
    ["ending", "Mengakhiri akun"],
    ["service", "Layanan"],
    ["liability", "Tanggung jawab kami"],
    ["apple", "App dari Apple"],
    ["changes", "Perubahan dan kontak"],
  ],
  body: (
    <>
      <Section id="about" title="Tentang ketentuan ini">
        <P>
          Ketentuan ini berlaku untuk aplikasi ponsel Simetry dan situs ini.
          “Kami” berarti pengelola Simetry. Dengan membuat akun atau memakai
          Simetry, kamu menyetujui ketentuan ini dan{" "}
          <A href="/community">pedoman komunitas</A>. Kalau tidak setuju, jangan
          memakai Simetry. Cara kami mengelola informasimu ada di{" "}
          <A href="/privacy">pemberitahuan privasi</A>.
        </P>
      </Section>

      <Section id="join" title="Siapa yang boleh memakai Simetry">
        <List
          items={[
            "Kamu harus berusia 18 tahun atau lebih.",
            "Untuk memakai Date, Friends, dan chat, kamu harus mahasiswa dan memverifikasi email kampusmu sendiri.",
            "Satu orang, satu akun.",
            "Kalau akunmu kami tangguhkan, jangan membuat akun lain.",
          ]}
        />
      </Section>

      <Section id="account" title="Akunmu">
        <P>
          Kamu masuk dengan kode yang dikirim ke emailmu, atau dengan Google,
          Apple, Microsoft, atau LinkedIn. Jangan bagikan email atau akun itu.
          Kamu bertanggung jawab atas apa yang dilakukan dengan akun Simetry-mu.
          Beri tahu kami kalau menurutmu ada orang lain yang memakainya.
        </P>
        <P>Informasi tentang dirimu harus benar dan terbaru.</P>
      </Section>

      <Section id="content" title="Kontenmu">
        <P>
          Foto, tulisan, rencana, dan pesanmu tetap milikmu. Kamu memberi kami
          izin non-eksklusif dan gratis untuk menyimpan, menyalin, mengubah
          ukuran, dan menampilkannya kepada orang yang diizinkan oleh pengaturan
          dan pilihanmu, hanya untuk menjalankan dan melindungi Simetry.
        </P>
        <P>
          Izin itu berakhir saat konten atau akunmu dihapus, kecuali untuk yang
          sudah disimpan orang lain dan catatan yang menurut{" "}
          <A href="/privacy#retention">pemberitahuan privasi</A> kami simpan.
        </P>
        <P>
          Unggah hanya yang berhak kamu pakai. Kami boleh menyembunyikan atau
          menghapus konten yang melanggar ketentuan ini atau hukum. Sebelum
          konten profil atau rencana diterbitkan, penyedia moderasi eksternal
          memeriksa teks dan foto terkait. Pemeriksaan ini tidak memindai
          obrolan pribadi secara otomatis. Lihat{" "}
          <A href="/privacy#moderation">pemberitahuan privasi</A> untuk
          detailnya.
        </P>
      </Section>

      <Section id="rules" title="Aturan">
        <P>
          Ikuti <A href="/community">pedoman komunitas</A>; pedoman itu bagian
          dari ketentuan ini. Kamu juga tidak boleh:
        </P>
        <List
          items={[
            "menyalin, mengambil, atau mengumpulkan informasi atau konten anggota;",
            "memakai bot, skrip, atau otomatisasi lain;",
            "mengakali batas, blokir, atau keamanan;",
            "membongkar app atau layanannya, kecuali bila diizinkan hukum;",
            "memakai Simetry untuk berjualan atau beriklan.",
          ]}
        />
      </Section>

      <Section id="safety" title="Keamanan">
        <P>
          Kami memeriksa bahwa anggota bisa membaca alamat email kampus, dan
          bahwa tanggal lahir yang ia berikan menunjukkan usia 18 tahun atau
          lebih. Kami tidak memeriksa dokumen identitas atau catatan kriminal,
          dan tidak menjamin perilaku siapa pun.
        </P>
        <P>
          Kamu yang menentukan dengan siapa kamu mengobrol dan bertemu, dan kamu
          bertanggung jawab atas keamanan serta perilakumu sendiri. Simetry
          bukan layanan darurat.{" "}
          <A href="/support#emergency">Nomor darurat ada di Bantuan.</A>
        </P>
      </Section>

      <Section id="plans" title="Rencana Friends">
        <P>
          Rencana dibuat dan dijalankan oleh anggota, bukan oleh kami. Kami
          tidak mengadakan, mengawasi, atau mengasuransikannya, dan tidak
          menerima atau menahan uang untuknya. Host yang memutuskan siapa yang
          bergabung. Biaya kegiatan adalah urusan para pesertanya.
        </P>
      </Section>

      <Section id="memberships" title="Plus dan Prime">
        <P>
          Simetry gratis dipakai dengan batas harian dan batas lainnya. Plus dan
          Prime adalah keanggotaan berbayar opsional yang menambah fitur; lihat{" "}
          <A href="/support#membership">isi masing-masing</A>. Keanggotaan belum
          bisa dibeli sebelum peluncuran.
        </P>
        <List
          items={[
            "Keanggotaan dijual untuk satu bulan atau tiga bulan lewat App Store milik Apple. Harga dan lamanya ditampilkan sebelum kamu membeli.",
            "Keanggotaan diperpanjang otomatis dengan harga dan lama yang sama sampai kamu membatalkannya. Batalkan di pengaturan langganan App Store, paling lambat 24 jam sebelum masa berjalan berakhir.",
            "Menghapus app atau akun tidak membatalkan keanggotaan, begitu juga penangguhan.",
            "Apple menerima pembayaran dan mengurus pengembalian dana, menurut ketentuannya sendiri. Ini tidak membatasi hakmu menurut hukum perlindungan konsumen.",
            "Fitur dan batas bisa berubah. Kalau perubahan menghilangkan hal penting yang sudah kamu bayar, kami memberi tahumu lebih dulu.",
          ]}
        />
      </Section>

      <Section id="ending" title="Mengakhiri akun">
        <P>
          Kamu bisa menghapus akun kapan saja di Profil, Pengaturan, Hapus akun.{" "}
          <A href="/privacy#retention">Pemberitahuan privasi menjelaskan</A> apa
          yang dihapus dan apa yang disimpan.
        </P>
        <P>
          Kami boleh menyembunyikan profilmu atau menangguhkan akunmu kalau kamu
          melanggar ketentuan ini atau hukum, atau membahayakan orang lain. Kami
          tidak wajib memperingatkanmu lebih dulu kalau orang lain terancam.
          Kalau menurutmu kami keliru, kirim email ke{" "}
          <Mail address={operator.supportEmail} />.
        </P>
      </Section>

      <Section id="service" title="Layanan">
        <P>
          Kami boleh menambah, mengubah, atau menghapus fitur, atau menutup
          Simetry. Kalau menutupnya, kami memberi tahu lebih dulu bila bisa.
        </P>
        <P>
          Kami berusaha menjaga Simetry tetap berjalan dan aman, tetapi tidak
          menjanjikan layanan selalu tersedia atau bebas kesalahan, atau kamu
          akan mendapat like, match, atau tempat di rencana.
        </P>
      </Section>

      <Section id="liability" title="Tanggung jawab kami">
        <P>
          Sejauh diizinkan hukum, kami tidak bertanggung jawab atas perbuatan
          anggota, daring maupun langsung, atau atas kerugian yang bukan akibat
          yang wajar dapat diperkirakan dari pelanggaran kami atas ketentuan ini
          atau dari kelalaian kami menjaga kehati-hatian yang wajar.
        </P>
        <P>
          Tidak ada bagian ketentuan ini yang membatasi tanggung jawab yang
          menurut hukum tidak boleh dibatasi, misalnya atas penipuan atau atas
          kematian atau cedera karena kelalaian. Tidak ada yang mengurangi hakmu
          menurut hukum negara tempat tinggalmu, termasuk hukum perlindungan
          konsumen, atau hakmu mengadu ke pengadilan atau regulator di sana.
        </P>
      </Section>

      <Section id="apple" title="App dari Apple">
        <P>
          App untuk iPhone dilisensikan kepadamu berdasarkan{" "}
          <A href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
            perjanjian lisensi standar Apple
          </A>
          . Apple bukan pihak dalam ketentuan ini dan tidak bertanggung jawab
          atas layanan Simetry.
        </P>
      </Section>

      <Section id="changes" title="Perubahan dan kontak">
        <P>
          Kalau kami mengubah ketentuan ini, tanggal di atas diperbarui. Kalau
          perubahannya penting, kami memberi tahumu lewat email atau di app
          sebelum berlaku. Kalau tidak setuju, berhenti memakai Simetry,
          batalkan keanggotaanmu, dan hapus akunmu.
        </P>
        <P>
          Pertanyaan atau keluhan: <Mail address={operator.supportEmail} />.
          Untuk hal lain: <Mail address={operator.generalEmail} />. Hubungi kami
          dulu, supaya kami bisa mencoba menyelesaikannya.
        </P>
      </Section>
    </>
  ),
};
