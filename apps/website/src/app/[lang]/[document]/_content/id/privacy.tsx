import { waitlistOpen } from "@/data/waitlist";
import {
  A,
  H3,
  Highlights,
  List,
  Mail,
  Note,
  P,
  Section,
  Table,
} from "../../_components/blocks";
import { operator, privacyUpdated } from "../operator";
import type { DocumentPage } from "../types";

export const privacy: DocumentPage = {
  title: "Pemberitahuan privasi",
  description:
    "Apa yang dikumpulkan Simetry, siapa yang bisa melihatnya, berapa lama disimpan, dan pilihan yang kamu punya.",
  lead: "Aplikasi kencan menyimpan hal-hal pribadi tentangmu. Pemberitahuan ini menjelaskan apa yang dikumpulkan Simetry, siapa yang bisa melihatnya, berapa lama kami menyimpannya, dan apa yang bisa kamu lakukan.",
  status: (
    <>
      Terakhir diperbarui {privacyUpdated.id}. Simetry belum diluncurkan;
      pemberitahuan ini berlaku saat app dibuka. Untuk Simetry Talk,
      pemberitahuan ini sudah berlaku. Halaman ini terjemahan dari{" "}
      <A href="/en/privacy">versi bahasa Inggris</A>.
    </>
  ),
  top: (
    <Highlights
      items={[
        {
          title: "Emailmu tetap rahasia",
          body: "Anggota lain tidak pernah melihat alamat email masukmu maupun email kampusmu.",
        },
        {
          title: "Tanggal lahirmu tidak disimpan",
          body: "Kami memakainya sekali untuk mengecek usiamu 18 tahun atau lebih, lalu membuangnya.",
        },
        {
          title: "Tanpa iklan atau penjualan data",
          body: "Kami memakai aktivitas di app untuk menyesuaikan saran profil, menghitung statistik Prime, dan menghitung bagaimana Simetry dipakai. Google juga mencantumkan penggunaan data untuk analitik di perangkat lunak loginnya.",
        },
        {
          title: "Sebagian jawaban hanya untukmu",
          body: "Agama, pandangan politik, dan siapa yang ingin kamu temui tidak pernah ditampilkan di profilmu.",
        },
        {
          title: "Chat tidak terenkripsi ujung ke ujung",
          body: "Pesan dikirim lewat koneksi terenkripsi dan disimpan di server kami.",
        },
        {
          title: "Kamu bisa menghapus semuanya",
          body: (
            <>
              Hapus akunmu di app. Beberapa catatan keamanan disimpan selama dua
              tahun. <A href="#retention">Lihat apa yang disimpan.</A>
            </>
          ),
        },
      ]}
    />
  ),
  contents: [
    ["who", "Siapa kami"],
    ["collect", "Yang kami kumpulkan"],
    ["sensitive", "Informasi sensitif"],
    ["use", "Alasan kami memakainya"],
    ["visibility", "Siapa yang bisa melihat"],
    ["moderation", "Laporan dan moderasi"],
    ["sharing", "Pihak lain yang menerima"],
    ["transfers", "Tempat penyimpanan"],
    ["retention", "Lama penyimpanan"],
    ["rights", "Pilihan dan hakmu"],
    ["countries", "Negaramu"],
    ["security", "Keamanan"],
    ["age", "Usia"],
    ["website", "Situs ini"],
    ["changes", "Perubahan dan kontak"],
  ],
  body: (
    <>
      <Section id="who" title="Siapa kami">
        <P>
          Simetry adalah aplikasi kencan untuk mahasiswa di Indonesia,
          Singapura, Malaysia, dan Australia. “Kami” berarti pengelola Simetry.{" "}
          Kami yang menentukan bagaimana data pribadimu dipakai dan bertanggung
          jawab atasnya.
        </P>
        <P>
          Pemberitahuan ini mencakup aplikasi ponsel Simetry, aplikasi web
          Simetry, Simetry Talk, dan situs ini. Untuk pertanyaan privasi, kirim
          email ke <Mail address={operator.privacyEmail} />.
        </P>
      </Section>

      <Section id="collect" title="Yang kami kumpulkan">
        <H3>Yang kamu berikan kepada kami</H3>
        <Table
          columns={["Informasi", "Isinya"]}
          rows={[
            [
              "Masuk",
              "Alamat emailmu dan, jika kamu membuat kata sandi, nilai hash kata sandi dengan salt acak. Untuk masuk lewat Google, Apple, Microsoft, atau LinkedIn, kami memakai ID akun dari penyedia dan email yang dibagikan. Kami bisa menyarankan nama depan dari nama yang diberikan. Untuk Apple, kami juga menyimpan token terenkripsi, hanya supaya kami bisa memutus Simetry dari Akun Apple-mu saat kamu menghapus akun. Kami mencatat persetujuanmu atas pedoman komunitas.",
            ],
            [
              "Verifikasi mahasiswa",
              "Alamat email kampusmu, yang memberi tahu kami kampusmu.",
            ],
            [
              "Cek usia",
              "Tanggal lahirmu, dicek saat kamu membuat akun. Kami tidak menyimpan tanggalnya.",
            ],
            [
              "Profil",
              "Nama depan, foto, gender, fakultas, apa yang kamu cari, bio, jawaban prompt, minat, isu yang dipedulikan, kualitas, bahasa, tinggi badan, pekerjaan, pendidikan, kota asal, olahraga, minum, merokok, rencana berkeluarga, anak, dan zodiak. Banyak di antaranya opsional.",
            ],
            [
              "Jawaban pribadi",
              "Siapa yang ingin kamu temui, apakah kamu memakai Date, agamamu, dan pandangan politikmu.",
            ],
            [
              "Chat",
              "Pesan, foto, dan video yang kamu kirim, balasan dan reaksimu, serta sampai mana kamu membaca sebuah percakapan.",
            ],
            [
              "Rencana Friends",
              "Judul, detail, tempat yang kamu ketik, tanggal, foto sampul, dan sasaran sebuah rencana, serta permintaan gabung beserta catatannya.",
            ],
            [
              "Pengajuan kampus",
              "Kalau kampusmu belum ada, nama dan domain emailnya (bagian setelah @). Kalau kamu minta dikabari lewat situs ini, alamat emailmu, domain itu, dan bahasa yang sedang kamu pakai.",
            ],
          ]}
        />
        <H3>Yang tercipta saat kamu memakai Simetry</H3>
        <Table
          columns={["Informasi", "Isinya"]}
          rows={[
            [
              "Aktivitas",
              "Like, lewati, match, foto mana yang tampil pertama saat seseorang memutuskan, filter, dan pengaturan visibilitasmu.",
            ],
            [
              "Pesan dari Simetry",
              "Apa yang kami tulis kepadamu di app, sampai mana kamu membacanya, balasanmu, dan apakah kamu menghentikan pesan ini.",
            ],
            [
              "Keamanan",
              "Orang yang kamu blokir, laporan yang kamu buat, laporan tentangmu, dan tindakan staf kami terhadap akun atau profilmu.",
            ],
            [
              "Keanggotaan",
              "Untuk memeriksa akses Plus dan Prime, membantumu soal pembelian, dan melihat apa yang dibeli anggota, kami memakai ID transaksi dan ID transaksi awal App Store atau token pembelian Google Play, produk, harga, mata uang, tanggal pembelian dan kedaluwarsa, serta status langganan. Kami juga mencatat keanggotaan gratis yang diberikan staf kami kepadamu. Apple atau Google menangani pembayaran. Di Android, kami memberi Google Play kode acak untuk akunmu supaya pembelian masuk ke akun yang benar. Kami tidak menerima data kartumu.",
            ],
            [
              "Teknis",
              "Sesi masuk, kapan kamu mendaftar, memverifikasi kampus, dan menyelesaikan profil, serta alamat jaringan (IP) selama kami memakainya untuk membatasi permintaan berulang. Server web di depan sistem kami juga mungkin menyimpan log akses biasa, berisi alamat jaringanmu dan alamat setiap permintaan. Log aplikasi kami tidak mencatat isi pesan, alamat email, atau apa yang kamu kirim dalam sebuah permintaan.",
            ],
            [
              "Simetry Talk",
              "Kapan kamu masuk, kapan kamu mencari teman ngobrol, dengan siapa kamu ngobrol, kapan, berapa lama, dan lewat video atau chat. Juga malam mana yang kamu bilang akan ikut. Kami tidak merekam apa yang kamu katakan, tulis, atau tunjukkan.",
            ],
          ]}
        />
        <P>
          App mengakses foto dan video yang kamu pilih. App tidak meminta izin
          untuk mengakses lokasi perangkat, kontak, kamera, atau mikrofon.
        </P>
        <H3>Notifikasi</H3>
        <P>
          App Android belum mengirim notifikasi. Di iOS, dengan izinmu, kami
          bisa mengirim notifikasi tentang match, suka, pesan, dan rencana
          Friends, juga promo dan kabar kalau kamu setuju, lewat Apple Push
          Notification service (APNs). Kami mengaitkan token APNs, ID perangkat
          acak, hash token sesi, platform, bahasa, dan pengaturan notifikasi
          dengan akunmu.
        </P>
        <P>
          Apple menerima token perangkat, isi notifikasi, jenis peristiwa, dan
          ID match, rencana, atau pesan yang terkait. Notifikasi pesan
          menampilkan nama pengirim, judul rencana untuk grup chat, dan awal
          pesannya, atau keterangan bahwa itu foto atau video. Di versi app
          terbaru kamu bisa mematikannya di Pengaturan → Notifikasi, lalu
          notifikasinya hanya bilang ada pesan baru. Notifikasi match bisa
          menyebut nama orang yang match denganmu, kecuali isi pesan di
          notifikasi kamu matikan. Notifikasi saat ada yang menyukaimu tidak
          menyebut siapa pun, dan bisa dimatikan di tempat yang sama. Promo dan
          kabar hanya dikirim kalau kamu setuju di app, paling banyak sehari
          sekali, dan bisa dimatikan di tempat yang sama. Kamu bisa mematikan
          semua notifikasi di Pengaturan iOS melalui Pemberitahuan → Simetry.
        </P>
        <P>
          Kami menghapus detail lokasi dan perangkat dari foto yang kamu unggah.
          Untuk video, kami menghapus bidang lokasi dan perangkat yang umum,
          tetapi sebagian data yang terekam di dalam videonya mungkin tetap ada.
        </P>
      </Section>

      <Section id="sensitive" title="Informasi sensitif">
        <P>
          Sebagian yang kamu ceritakan sangat sensitif. Gender bersama siapa
          yang ingin kamu temui bisa mengungkap orientasi seksualmu. Agama dan
          pandangan politik dilindungi hukum di beberapa negara yang kami
          layani. Sebagian jawaban profil, misalnya isu yang kamu pedulikan,
          juga bisa mengisyaratkan keyakinanmu.
        </P>
        <P>
          Kami menerimanya hanya karena kamu memilih jawabanmu di app, dan kami
          menyimpannya berdasarkan persetujuanmu. Untuk agama dan pandangan
          politik kamu bisa memilih “Lebih baik tidak dijawab”. Kedua jawaban
          itu hanya terlihat olehmu, dan tidak dipakai untuk pencocokan atau
          filter.
        </P>
        <P>
          Kamu bisa mengubah jawabanmu kapan saja di profil, atau mencabut
          persetujuanmu dengan mengirim email kepada kami atau menghapus akunmu.
          Tanpa gendermu dan siapa yang ingin kamu temui, kami tidak bisa
          menyediakan Date.
        </P>
      </Section>

      <Section id="use" title="Alasan kami memakainya">
        <Table
          columns={["Tujuan", "Informasi yang dipakai", "Dasar hukum"]}
          rows={[
            [
              "Menjalankan akunmu",
              "Data masuk, verifikasi mahasiswa, cek usia",
              "Menyediakan layanan yang kamu minta; kewajiban hukum untuk mencegah anak di bawah 18 tahun",
            ],
            [
              "Date, chat, dan rencana",
              "Profil, jawaban pribadi, aktivitas, chat, rencana",
              "Menyediakan layanan yang kamu minta; persetujuanmu untuk informasi sensitif",
            ],
            [
              "Menjaga keamanan anggota",
              "Laporan, blokir, batas permintaan, keputusan moderasi",
              "Kepentingan sah kami dan anggota lain atas keamanan, serta kewajiban hukum",
            ],
            [
              "Keanggotaan",
              "Catatan pembelian dan keanggotaan gratis",
              "Menyediakan yang kamu beli; kewajiban hukum",
            ],
            [
              "Memahami perkembangan Simetry",
              "Kampus, pembelian, serta tanggal dan waktu pendaftaran, profil, like, match, rencana, pesan, dan obrolan di Simetry Talk, tetapi tidak pernah isinya",
              "Kepentingan sah kami untuk menjalankan dan memperbaiki Simetry",
            ],

            [
              "Memberi tahu kamu soal Simetry",
              "Kampusmu, bahasamu, serta apa yang berubah pada akun atau laporanmu",
              "Menyediakan layanan yang kamu minta; kepentingan sah kami untuk memberi tahu kamu. Kamu bisa menghentikan pesan ini",
            ],
            [
              "Membuka kampus baru",
              "Pengajuan kampus, dari app atau situs ini",
              "Persetujuanmu saat mengirim pengajuan",
            ],
            [
              "Menjawabmu dan memenuhi hukum",
              "Apa pun yang menyangkut permintaanmu atau perintah yang sah",
              "Kewajiban hukum",
            ],
          ]}
        />
        <P>
          Kami tidak memakai informasimu untuk iklan, dan kami tidak membuat
          keputusan otomatis tentangmu yang berdampak hukum atau sama seriusnya.
        </P>
        <H3>Analitik di app</H3>
        <P>
          Kami memakai preferensi dan aktivitas untuk menyarankan profil. Untuk
          statistik Prime, kami menghitung like, keputusan melewati profil, dan
          match yang terkait dengan akun. Kami memakai selisih waktu lokalmu
          dari UTC untuk mengelompokkan like per hari selama 14 hari. Statistik
          foto utama muncul setelah sedikitnya 20 keputusan. Kami menghitung
          like dan keputusan melewati profil berdasarkan ID foto tanpa
          menganalisis isi gambar untuk statistik ini.
        </P>
        <P>
          Kami juga menghitung berapa orang yang bergabung, menyelesaikan
          profil, match, mengobrol, dan membeli keanggotaan, secara total dan
          per kampus. Basis data statistik terpisah menyimpan yang diperlukan
          untuk itu: nomor akun internal, kampus, tanggal dan waktu, serta
          paket, harga, mata uang, dan status pengembalian dana pembelian.
          Isinya tidak termasuk nama, alamat email, pesan, foto, atau jawaban
          profil. Kami tidak memakai perusahaan analitik untuk ini.
        </P>
      </Section>

      <Section id="visibility" title="Siapa yang bisa melihat">
        <H3>Orang di Date</H3>
        <P>
          Saat profilmu terlihat, mahasiswa dari kampus mana pun di Simetry bisa
          melihatnya, tidak hanya dari kampusmu, selama preferensi kalian cocok
          dari dua arah. Mereka melihat nama depan, foto, kampus, fakultas, dan
          detail profil yang kamu tambahkan. Mereka tidak melihat alamat
          emailmu, siapa yang ingin kamu temui, apakah kamu memakai Date,
          agamamu, atau pandangan politikmu.
        </P>
        <H3>Like</H3>
        <P>
          Anggota Plus dan Prime bisa melihat profil orang yang menyukai mereka.
          Akun gratis melihat jumlahnya, gambar yang sangat diburamkan, dan
          kampus orang itu. Anggota Prime juga melihat angka total tentang
          profil mereka sendiri, seperti like per foto dan dari kampus mana like
          datang. Sebuah kampus baru disebut namanya setelah menyumbang minimal
          tiga like.
        </P>
        <H3>Match-mu</H3>
        <P>
          Match bisa mengobrol denganmu, melihat pesannya yang mana yang sudah
          kamu baca, dan tetap melihat profilmu meski kamu menyembunyikannya
          atau mematikan Date. Dari layar match, salah satu dari kalian bisa
          membagikan gambar yang menampilkan kedua nama depan, foto utama, dan
          lambang kampus.
        </P>
        <H3>Rencana Friends</H3>
        <P>
          Orang yang menjadi sasaran sebuah rencana bisa melihat nama depan,
          foto utama, kampus, fakultas, dan bio host serta orang-orang di
          dalamnya, termasuk yang tidak memakai Date. Anggota grup chat rencana
          melihat apa yang kamu tulis di sana, reaksimu, dan sampai mana kamu
          sudah membaca.
        </P>
        <P>
          Sebuah rencana bisa dibagikan lewat tautan. Siapa pun yang punya
          tautannya, meski tanpa akun, bisa melihat judul, jenis, hari, dan sisa
          tempat rencana itu. Mereka tidak melihat siapa yang ikut, tempatnya,
          atau kampusnya.
        </P>

        <H3>Simetry Talk</H3>
        <P>
          Orang yang ngobrol denganmu melihat kampusmu, dan videomu kalau kamu
          memilih video. Mereka tidak melihat nama, alamat email, atau profilmu.
        </P>
        <H3>Kendalimu</H3>
        <List
          items={[
            "Matikan “Tampilkan aku di Date” supaya tidak muncul lagi ke orang baru. Rencana yang kamu adakan tetap terlihat.",
            "Anggota Prime bisa menyalakan mode samaran supaya hanya muncul ke orang yang sudah mereka like.",
            "Blokir seseorang supaya kalian tidak saling lihat lagi. Dia tidak diberi tahu.",
          ]}
        />
        <Note>
          Siapa pun yang bisa melihat sesuatu bisa mengambil tangkapan layarnya.
          Bagikan hanya yang kamu rela disimpan orang lain.
        </Note>
      </Section>

      <Section id="moderation" title="Laporan dan moderasi">
        <P>
          Laporan berisi alasan yang kamu pilih, tanggalnya, serta nomor akun
          internalmu dan orang yang dilaporkan. Laporan tidak memuat pesan atau
          fotomu. Orang itu tidak diberi tahu siapa pelapornya. Staf berwenang
          bisa menutup laporan, menyembunyikan profil, atau menangguhkan akun.
        </P>
        <P>
          Staf berwenang bisa mencari anggota lewat nama depan, alamat email,
          atau nomor akun. Mereka melihat nama depan, foto, kampus, bio, dan
          jawaban prompt anggota itu, laporan tentangnya beserta pelapornya,
          tanggal dan status akun, serta keanggotaannya. Alat staf kami tidak
          menampilkan like, match, agama, pandangan politik, atau siapa yang
          ingin kamu temui. Kami mencatat setiap kali staf mencari, membuka data
          anggota, atau mengubah sesuatu, dan alasannya saat mereka
          menyembunyikan profil, menangguhkan akun, atau memberi keanggotaan.
        </P>
        <P>
          Untuk Simetry Talk, staf berwenang bisa melihat alamat email kampus
          semua orang yang pernah masuk, siapa yang bilang akan ikut malam itu,
          siapa yang sedang mencari teman ngobrol, serta siapa yang ngobrol
          dengan siapa, kapan, dan berapa lama. Ini dipakai untuk menjalankan
          Simetry Talk, menjaganya tetap aman, dan melihat bagaimana Simetry
          Talk dipakai. Mereka tidak bisa melihat atau mendengar obrolannya.
          Kami mencatat saat staf membaca alamat ini.
        </P>

        <P>
          Simetry bisa menulis kepadamu di app, sebagai chat bernama Simetry.
          Sebagian pesan otomatis, misalnya saat staf kami mengganti kampusmu
          atau sudah meninjau laporanmu. Sebagian lain ditulis staf untuk semua
          orang, satu negara, atau satu kampus, tidak pernah untuk satu orang
          pilihan. Staf melihat siapa yang menerima pesan otomatis dan apakah
          sudah dibaca, serta berapa orang yang membaca pesan lainnya.
          Balasannya tidak dibaca siapa pun. Unmatch atau blokir Simetry di app
          untuk menghentikan pesan ini.
        </P>
        <P>
          Alat moderasi kami tidak menampilkan pesan pribadi. Pesan tidak
          terenkripsi ujung ke ujung, jadi orang yang menjalankan sistem kami
          secara teknis bisa menjangkaunya; itu hanya kami izinkan bila
          diperlukan agar layanan tetap berjalan dan aman, atau bila diwajibkan
          hukum. Kami tidak memindai foto atau pesan secara otomatis.
        </P>
      </Section>

      <Section id="sharing" title="Pihak lain yang menerima">
        <P>
          Kami tidak menjual atau menyewakan informasimu. Selain anggota yang
          dijelaskan di atas, pihak-pihak ini menerima sebagian:
        </P>
        <Table
          columns={["Siapa", "Untuk apa"]}
          rows={[
            [
              "Hosting",
              "Penyedia hosting yang menjalankan server dan basis data kami.",
            ],
            [
              "Penyimpanan foto dan video",
              "Penyedia penyimpanan untuk foto profil, serta foto dan video yang dikirim di chat.",
            ],
            [
              "Pengiriman email",
              "Layanan email mengirim kode masuk dan verifikasi, petunjuk pengaturan ulang kata sandi, pemberitahuan bahwa staf kami mengganti kampusmu, serta kabar soal kampus yang kamu tanyakan.",
            ],
            [
              "Apple",
              "Masuk dengan Apple, pembelian di App Store, dan pengiriman notifikasi opsional lewat APNs.",
            ],
            [
              "Google",
              "Google Sign-In, penggunaan data seperti dijelaskan di bawah, serta pembelian dan pemeriksaan langganan Google Play di Android.",
            ],
            ["Microsoft", "Masuk dengan Microsoft, kalau kamu memakainya."],
            ["LinkedIn", "Masuk dengan LinkedIn, kalau kamu memakainya."],
            [
              "Vercel",
              "Menjalankan hosting situs ini dan aplikasi web, dan meneruskan apa yang kamu kirim dari keduanya.",
            ],
            [
              "Pihak berwenang",
              "Polisi, pengadilan, atau regulator, bila diwajibkan hukum atau untuk melindungi seseorang dari bahaya serius.",
            ],
          ]}
        />
        <H3>Google Sign-In</H3>
        <P>
          Jika kamu masuk lewat Google, Simetry memakai ID akun, email, dan nama
          jika tersedia. Kami tidak meminta akses tambahan ke nomor telepon atau
          lokasimu.
        </P>
        <P>
          Di Android, proses masuk ditangani layanan Google Play di ponselmu. Di
          iOS, dalam manifes privasi SDK untuk login, Google mencantumkan nama,
          email, nomor telepon, dan perkiraan lokasi untuk fungsi app, ID
          perangkat dan data penggunaan lainnya untuk analitik, serta ID
          pengguna dan jenis data lainnya untuk keduanya. Google menyatakan
          kategori ini terkait denganmu dan tidak digunakan untuk pelacakan.
          Daftar ini tidak menunjukkan data mana yang Google kumpulkan setiap
          kali kamu masuk.
        </P>
        <P>
          Apple, Google, Microsoft, LinkedIn, dan Vercel mengelola informasi
          berdasarkan pemberitahuan privasi mereka sendiri. Kalau Simetry suatu
          saat digabung atau dijual, kami akan memberi tahumu sebelum
          informasimu berada di bawah pemberitahuan yang berbeda.
        </P>
      </Section>

      <Section id="transfers" title="Tempat penyimpanan">
        <P>
          Karena kami melayani mahasiswa di empat negara, informasimu
          kemungkinan disimpan atau diproses di luar negara tempat tinggalmu.
          Kami mengirimnya ke luar negeri hanya bila tempat tujuan melindunginya
          dengan standar yang setara, bila kontrak atau pengaman lain mewajibkan
          perlindungan itu, atau dengan persetujuanmu, sesuai yang diwajibkan
          hukum negaramu.
        </P>
      </Section>

      <Section id="retention" title="Lama penyimpanan">
        <Table
          columns={["Informasi", "Disimpan"]}
          rows={[
            ["Kode masuk", "30 menit."],
            [
              "Permintaan dari situs ini",
              "Paling lama satu tahun, lalu dihapus otomatis.",
            ],
            ["Hitungan permintaan kode", "Satu hari."],
            ["Sesi masuk", "Tujuh hari, atau sampai kamu keluar."],
            [
              "Siapa ngobrol dengan siapa di Simetry Talk",
              "30 hari sejak obrolan dimulai.",
            ],
            [
              "Malam yang kamu bilang akan ikut",
              "Satu hari setelah malam itu.",
            ],
            [
              "Pendaftaran notifikasi",
              "Kami memeriksa sesi sebelum mengirim notifikasi. Mematikan notifikasi atau keluar dari akun tidak otomatis menghapus pendaftaran. Pendaftaran bisa diganti atau dihapus jika token tidak valid, dan dihapus saat akun dihapus.",
            ],
            [
              "Profil, foto, dan pengaturan",
              "Sampai kamu mengubah atau menghapusnya, atau menghapus akunmu.",
            ],
            ["Like, lewati, dan match", "Sampai kamu menghapus akunmu."],
            [
              "Rencana Friends",
              "Sampai host menghapus akunnya, termasuk rencana yang sudah selesai atau dibatalkan. Foto sampul rencana yang dibatalkan dihapus.",
            ],
            [
              "Chat",
              "Sampai kamu atau lawan bicaramu menghapus akun. Unmatch atau blokir menghilangkan chat dari kedua layar, tetapi tidak dari server kami. Kamu belum bisa menghapus pesan satu per satu.",
            ],
            [
              "Pesan dari Simetry",
              "Sampai kamu menghapus akunmu. Yang kami tulis ke sebuah kelompok tetap kami simpan, tanpa siapa penerimanya.",
            ],
            ["Laporan tentang akun aktif", "Selama akunnya ada."],
            [
              "Catatan staf tentang akunmu",
              "Selama akunmu ada, dan dua tahun setelah kamu menghapusnya.",
            ],
            [
              "Basis data statistik",
              "Dibuat ulang dari catatan terkini, biasanya sekali sehari. Like, match, rencana, dan pesan dihitung untuk sekitar enam bulan.",
            ],
            [
              "Kampus yang diusulkan sebelum masuk",
              "Nama dan domain email kampus, tidak terhubung denganmu. Kami belum menetapkan batas waktunya.",
            ],
          ]}
        />
        <H3>Saat kamu menghapus akun</H3>
        <P>
          Alamat masuk dan kampusmu, tautan ke Google, Apple, Microsoft, atau
          LinkedIn, profil, foto, like, lewati, match, chat, pesan yang kamu
          kirim di grup chat, rencana yang kamu adakan, permintaan gabungmu,
          pengajuan kampus (termasuk yang dikirim lewat situs ini dengan alamat
          yang sama), dan catatan pembelian yang terhubung ke akunmu dihapus.
          Chat pribadi juga hilang bagi lawan bicaramu. Basis data statistik
          menyusul saat dibuat ulang berikutnya. Ini tidak bisa dibatalkan.
        </P>
        <P>
          Agar pembaruan langganan diproses sesuai urutan, kami dapat menyimpan
          ID transaksi Apple, waktu peristiwa, pengenal app dan lingkungan App
          Store, serta status pencabutan secara terpisah tanpa ID akun Simetry.
        </P>
        <P>
          Supaya menghapus akun tidak menjadi cara lolos dari blokir atau
          laporan, kami menyimpan hal berikut selama <strong>dua tahun</strong>,
          lalu menghapusnya otomatis:
        </P>
        <List
          items={[
            "sidik acak berkunci dari alamat email kampusmu, yang tidak bisa dibaca balik menjadi alamatnya;",
            "blokir yang kamu buat dan blokir terhadapmu, terhubung ke nomor akun internal lamamu;",
            "hubungan antara laporan tentangmu dan nomor itu;",
            "apakah staf kami menyembunyikan profilmu, dan catatan staf tentang nomor itu.",
          ]}
        />
        <P>
          Kalau masih ada laporan terbuka tentangmu saat kamu menghapus akun,
          kami juga menyimpan salinan nama depan, kampus, bio, dan foto utamamu.
          Hanya staf berwenang yang bisa melihatnya, untuk memutuskan laporan
          itu. Kami menghapusnya saat laporan terbuka terakhir tentangmu
          selesai, atau <strong>30 hari</strong> setelah kamu menghapus akun,
          mana yang lebih dulu. Kalau kamu kembali sebelum itu, salinan ini
          tetap menyertai laporan selama sisa 30 hari tersebut.
        </P>
        <P>
          Kalau kamu kembali dalam dua tahun dengan alamat kampus yang sama,
          blokir dan laporan itu, serta keputusan apa pun untuk menyembunyikan
          profilmu, berlaku pada akun barumu. Setelah dua tahun, laporan yang
          tersisa berisi alasan, tanggal, hasil, staf yang memutuskannya, nomor
          laporan, dan nomor akun pelapornya, kalau dia masih anggota. Laporan
          itu tidak lagi menunjuk kepadamu. Kami juga menyimpan nomor akun
          internal lamamu secara terpisah, sebagai bukti bahwa akun itu sudah
          dihapus.
        </P>
      </Section>

      <Section id="rights" title="Pilihan dan hakmu">
        <P>
          Di app kamu bisa mengubah atau menghapus foto dan jawabanmu,
          menyembunyikan profil, membuka blokir, dan menghapus akunmu (Profil,
          lalu Pengaturan, lalu Hapus akun).
        </P>
        <P>
          Tergantung tempat tinggalmu, kamu juga bisa meminta kami memberi akses
          atau salinan informasimu, mengoreksinya, menghapusnya, membatasi atau
          menghentikan pemakaiannya, memindahkannya ke layanan lain, atau
          mencabut persetujuanmu. Kirim email ke{" "}
          <Mail address={operator.privacyEmail} /> dari alamat email Simetry-mu.{" "}
          Kami mungkin perlu memastikan permintaan itu memang darimu, dan tidak
          ada biaya kecuali hukum mengizinkan biaya yang wajar.
        </P>
        <P>
          Mencabut persetujuan tidak membatalkan hal yang sudah dilakukan
          sebelumnya, dan bisa berarti kami tidak lagi dapat menyediakan
          sebagian layanan.
        </P>
      </Section>

      <Section id="countries" title="Negaramu">
        <H3>Indonesia</H3>
        <P>
          Berlaku Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data
          Pribadi. Kamu berhak atas informasi, akses dan salinan, perbaikan,
          pengakhiran pemrosesan dan penghapusan, penarikan persetujuan,
          keberatan atas keputusan otomatis, pembatasan, portabilitas, dan ganti
          rugi. Kami menindaklanjuti permintaan akses, perbaikan, pembatasan,
          dan penarikan persetujuan dalam 3 × 24 jam. Kalau datamu bocor, kami
          memberi tahumu dan lembaga terkait secara tertulis dalam 3 × 24 jam.
          Kamu bisa mengadu ke Kementerian Komunikasi dan Digital (Komdigi) atau
          lembaga pelindungan data pribadi setelah lembaga itu beroperasi.
        </P>
        <H3>Singapura</H3>
        <P>
          Berlaku Personal Data Protection Act 2012. Kamu boleh meminta akses
          dan perbaikan, serta mencabut persetujuan. Kami menjawab secepatnya;
          kalau butuh lebih dari 30 hari, kami beri tahu kapan jawabannya bisa
          diharapkan. Kamu bisa mengadu ke Personal Data Protection Commission
          di <A href="https://www.pdpc.gov.sg">pdpc.gov.sg</A>.
        </P>
        <H3>Malaysia</H3>
        <P>
          Berlaku Personal Data Protection Act 2010, sebagaimana diubah pada
          2024. Kamu boleh meminta akses dan perbaikan, yang kami jawab dalam 21
          hari, mencabut persetujuan, meminta kami menghentikan pemrosesan yang
          menimbulkan kerugian atau tekanan, dan, bila secara teknis
          memungkinkan, meminta datamu dikirim ke layanan lain. Kamu bisa
          mengadu ke Personal Data Protection Commissioner di{" "}
          <A href="https://www.pdp.gov.my">pdp.gov.my</A>.
        </P>
        <H3>Australia</H3>
        <P>
          Kami mengelola informasimu sesuai Privacy Act 1988 dan Australian
          Privacy Principles. Kamu boleh meminta akses dan perbaikan, serta
          mengadu kepada kami soal cara kami mengelola informasimu; kami
          menjawab dalam 30 hari. Kalau tidak puas, kamu bisa menghubungi Office
          of the Australian Information Commissioner di{" "}
          <A href="https://www.oaic.gov.au">oaic.gov.au</A>.
        </P>
      </Section>

      <Section id="security" title="Keamanan">
        <P>
          Koneksi ke Simetry dienkripsi. Kode masuk dan kunci sesi disimpan
          dalam bentuk teracak, HP-mu menyimpan data masukmu di penyimpanan
          amannya, dan setiap bagian sistem kami memeriksa apa yang boleh kamu
          lihat. Tidak ada sistem yang aman sempurna. Kalau kebocoran
          kemungkinan merugikanmu, kami akan memberi tahumu dan pihak berwenang
          terkait sesuai ketentuan hukum.
        </P>
      </Section>

      <Section id="age" title="Usia">
        <P>
          Simetry hanya untuk orang berusia 18 tahun atau lebih. Kalau menurutmu
          ada anggota di bawah 18 tahun, laporkan dan pilih “Di bawah 18 tahun”,
          atau kirim email ke <Mail address={operator.privacyEmail} />. Kami
          menangguhkan akun milik siapa pun yang berusia di bawah 18 tahun.
          Lihat <A href="/child-safety">standar keselamatan anak</A> kami.
        </P>
      </Section>

      <Section id="website" title="Situs ini">
        <P>
          {waitlistOpen
            ? "Situs ini tidak punya akun. Satu-satunya formulir, di bagian Kampus, meminta alamat emailmu dan domain email kampus, supaya kami bisa mengabarimu saat kampus itu ditambahkan. Data itu hanya dipakai untuk itu dan disimpan paling lama setahun. Supaya formulir tidak disalahgunakan, kami menghitung sebentar jumlah permintaan per alamat jaringan."
            : "Situs ini tidak punya akun atau formulir."}{" "}
          Situs mengingat di penyimpanan sesi browsermu bahwa kamu sudah melihat
          animasi pembuka, supaya tidak diputar lagi di tab yang sama. Situs
          tampil dalam bahasa Inggris kecuali kamu memilih bahasa lain; satu
          cookie lalu mengingat pilihan itu selama satu tahun. Kami tidak
          memasang cookie lain dan tidak memakai analitik atau iklan. Penyedia
          hosting situs kami, Vercel, mungkin menyimpan log server biasa,
          seperti alamat jaringan dan jenis browsermu. Orang dan percakapan
          dalam gambar di situs ini hanya contoh.
        </P>
        <P>
          Aplikasi web Simetry, tempat kamu bisa masuk, memakai cookie hanya
          supaya kamu tetap masuk, untuk menyelesaikan pendaftaran atau proses
          masuk, dan untuk mengingat bahasamu. Kami tidak memasang cookie
          analitik atau iklan di sana. Kalau masuk dengan Google tersedia di
          sana, tombolnya dimuat dari Google.
        </P>
      </Section>

      <Section id="changes" title="Perubahan dan kontak">
        <P>
          Kalau pemberitahuan ini kami ubah, tanggal di atas diperbarui. Kalau
          perubahannya penting, kami memberi tahumu lewat email atau di app
          sebelum berlaku.
        </P>
        <P>
          Pertanyaan atau keluhan: <Mail address={operator.privacyEmail} />.{" "}
          Lihat juga <A href="/community">pedoman komunitas</A> dan{" "}
          <A href="/support">Bantuan</A>.
        </P>
      </Section>
    </>
  ),
};
