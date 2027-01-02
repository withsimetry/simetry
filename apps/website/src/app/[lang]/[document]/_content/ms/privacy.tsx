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
  title: "Notis privasi",
  description:
    "Apa yang Simetry kumpulkan, siapa yang boleh melihatnya, berapa lama disimpan dan pilihan yang anda ada.",
  lead: "Aplikasi dating menyimpan perkara peribadi tentang anda. Notis ini menerangkan apa yang Simetry kumpulkan, siapa yang boleh melihatnya, berapa lama kami menyimpannya dan apa yang anda boleh buat.",
  status: (
    <>
      Kemas kini terakhir {privacyUpdated.ms}. Simetry belum dilancarkan; notis
      ini berkuat kuasa apabila app dibuka. Bagi Simetry Talk, notis ini sudah
      berkuat kuasa. Halaman ini ialah terjemahan{" "}
      <A href="/en/privacy">versi bahasa Inggeris</A>.
    </>
  ),
  top: (
    <Highlights
      items={[
        {
          title: "E-mel anda kekal sulit",
          body: "Ahli lain tidak pernah nampak alamat e-mel log masuk atau e-mel universiti anda.",
        },
        {
          title: "Tarikh lahir anda tidak disimpan",
          body: "Kami menggunakannya sekali untuk menyemak anda berumur 18 tahun ke atas, kemudian membuangnya.",
        },
        {
          title: "Tiada iklan atau penjualan data",
          body: "Kami menggunakan aktiviti dalam app untuk menyesuaikan cadangan profil, mengira statistik Prime dan mengira cara Simetry digunakan. Google turut menyatakan penggunaan data untuk analitik dalam perisian log masuknya.",
        },
        {
          title: "Sesetengah jawapan hanya untuk anda",
          body: "Agama, pandangan politik dan siapa yang anda mahu kenali tidak pernah dipaparkan pada profil anda.",
        },
        {
          title: "Sembang tidak disulitkan hujung ke hujung",
          body: "Mesej dihantar melalui sambungan yang disulitkan dan disimpan pada pelayan kami.",
        },
        {
          title: "Anda boleh memadam semuanya",
          body: (
            <>
              Padam akaun anda dalam app. Beberapa rekod keselamatan disimpan
              selama dua tahun.{" "}
              <A href="#retention">Lihat apa yang disimpan.</A>
            </>
          ),
        },
      ]}
    />
  ),
  contents: [
    ["who", "Siapa kami"],
    ["collect", "Apa yang kami kumpul"],
    ["sensitive", "Maklumat sensitif"],
    ["use", "Sebab kami menggunakannya"],
    ["visibility", "Siapa boleh melihat"],
    ["moderation", "Laporan dan moderasi"],
    ["sharing", "Pihak lain yang menerima"],
    ["transfers", "Tempat penyimpanan"],
    ["retention", "Tempoh penyimpanan"],
    ["rights", "Pilihan dan hak anda"],
    ["countries", "Negara anda"],
    ["security", "Keselamatan"],
    ["age", "Umur"],
    ["website", "Laman web ini"],
    ["changes", "Perubahan dan hubungan"],
  ],
  body: (
    <>
      <Section id="who" title="Siapa kami">
        <P>
          Simetry ialah aplikasi dating untuk pelajar universiti di Indonesia,
          Singapura, Malaysia dan Australia. “Kami” bermaksud pengendali
          Simetry. Kami menentukan bagaimana data peribadi anda digunakan dan
          bertanggungjawab ke atasnya.
        </P>
        <P>
          Notis ini meliputi aplikasi mudah alih Simetry, aplikasi web Simetry,
          Simetry Talk dan laman web ini. Untuk soalan privasi, e-mel{" "}
          <Mail address={operator.privacyEmail} />.
        </P>
      </Section>

      <Section id="collect" title="Apa yang kami kumpul">
        <H3>Apa yang anda berikan kepada kami</H3>
        <Table
          columns={["Maklumat", "Kandungannya"]}
          rows={[
            [
              "Log masuk",
              "Alamat e-mel anda dan, jika anda menetapkan kata laluan, nilai cincangan kata laluan dengan salt rawak. Untuk log masuk melalui Google, Apple, Microsoft atau LinkedIn, kami menggunakan ID akaun daripada penyedia dan alamat e-mel yang dikongsi. Kami boleh mencadangkan nama pertama berdasarkan nama yang diberikan. Untuk Apple, kami juga menyimpan token yang disulitkan, hanya supaya kami boleh memutuskan Simetry daripada Akaun Apple anda apabila anda memadam akaun. Kami merekodkan persetujuan anda terhadap garis panduan komuniti.",
            ],
            [
              "Pengesahan pelajar",
              "Alamat e-mel universiti anda, yang memberitahu kami universiti anda.",
            ],
            [
              "Semakan umur",
              "Tarikh lahir anda, disemak apabila anda membuat akaun. Kami tidak menyimpan tarikh itu.",
            ],
            [
              "Profil",
              "Nama pertama, gambar, jantina, fakulti, apa yang anda cari, bio, jawapan prompt, minat, isu yang diambil berat, kualiti, bahasa, ketinggian, pekerjaan, pendidikan, kampung halaman, senaman, minum, merokok, rancangan keluarga, anak dan zodiak. Banyak daripadanya adalah pilihan.",
            ],
            [
              "Jawapan peribadi",
              "Siapa yang anda mahu kenali, sama ada anda menggunakan Date, agama anda dan pandangan politik anda.",
            ],
            [
              "Sembang",
              "Mesej, gambar dan video yang anda hantar, balasan dan reaksi anda, serta setakat mana anda telah membaca sesuatu perbualan.",
            ],
            [
              "Rancangan Friends",
              "Tajuk, butiran, tempat yang anda taip, tarikh, gambar muka dan sasaran sesuatu rancangan, serta permintaan sertai berserta nota.",
            ],
            [
              "Permintaan universiti",
              "Jika universiti anda tiada, nama dan domain e-melnya (bahagian selepas @). Jika anda minta dimaklumkan melalui laman web ini, alamat e-mel anda, domain itu dan bahasa yang sedang anda gunakan.",
            ],
          ]}
        />
        <H3>Apa yang terhasil semasa anda menggunakan Simetry</H3>
        <Table
          columns={["Maklumat", "Kandungannya"]}
          rows={[
            [
              "Aktiviti",
              "Like, langkauan, match, gambar mana yang dipaparkan dahulu semasa seseorang membuat keputusan, penapis dan tetapan keterlihatan anda.",
            ],
            [
              "Mesej daripada Simetry",
              "Apa yang kami tulis kepada anda dalam app, setakat mana anda membacanya, balasan anda dan sama ada anda menghentikan mesej ini.",
            ],
            [
              "Keselamatan",
              "Orang yang anda sekat, laporan yang anda buat, laporan tentang anda dan tindakan kakitangan kami terhadap akaun atau profil anda.",
            ],
            [
              "Keahlian",
              "Untuk menyemak akses Plus dan Prime, membantu anda tentang pembelian dan melihat apa yang dibeli ahli, kami menggunakan ID transaksi dan ID transaksi asal App Store atau token pembelian Google Play, produk, harga, mata wang, tarikh pembelian dan tamat tempoh serta status langganan. Kami juga merekodkan keahlian percuma yang diberikan kakitangan kami kepada anda. Apple atau Google mengurus pembayaran. Pada Android, kami memberi Google Play kod rawak untuk akaun anda supaya pembelian sampai ke akaun yang betul. Kami tidak menerima butiran kad anda.",
            ],
            [
              "Teknikal",
              "Sesi log masuk, bila anda mendaftar, mengesahkan universiti dan melengkapkan profil, serta alamat rangkaian (IP) anda semasa kami menggunakannya untuk mengehadkan permintaan berulang. Pelayan web di hadapan sistem kami juga mungkin menyimpan log akses biasa, dengan alamat rangkaian anda dan alamat setiap permintaan. Log aplikasi kami tidak merekod kandungan mesej, alamat e-mel atau apa yang anda hantar dalam permintaan.",
            ],
            [
              "Simetry Talk",
              "Bila anda log masuk, bila anda mencari teman berbual, dengan siapa anda berbual, bila, berapa lama dan sama ada melalui video atau sembang. Juga malam mana yang anda kata akan sertai. Kami tidak merakam apa yang anda katakan, tulis atau tunjukkan.",
            ],
          ]}
        />
        <P>
          App mengakses gambar dan video yang anda pilih. App tidak meminta
          kebenaran untuk mengakses lokasi peranti, kenalan, kamera atau
          mikrofon.
        </P>
        <H3>Pemberitahuan</H3>
        <P>
          App Android belum menghantar pemberitahuan. Pada iOS, dengan kebenaran
          anda, kami boleh menghantar pemberitahuan tentang match, suka, mesej
          dan rancangan Friends, serta promosi dan berita jika anda bersetuju,
          melalui Apple Push Notification service (APNs). Kami memautkan token
          APNs, ID peranti rawak, nilai cincangan token sesi, platform, bahasa
          dan tetapan pemberitahuan kepada akaun anda.
        </P>
        <P>
          Apple menerima token peranti, kandungan pemberitahuan, jenis peristiwa
          dan ID match, rancangan atau mesej yang berkaitan. Pemberitahuan mesej
          menunjukkan nama penghantar, tajuk rancangan bagi sembang kumpulan dan
          permulaan mesej, atau bahawa ia gambar atau video. Dalam versi app
          terbaharu anda boleh mematikannya di Tetapan → Pemberitahuan, lalu
          pemberitahuan hanya menyebut ada mesej baharu. Pemberitahuan match
          mungkin menyebut nama orang yang match dengan anda, kecuali anda
          mematikan pratonton mesej. Pemberitahuan bahawa seseorang menyukai
          anda tidak menyebut sesiapa, dan boleh dimatikan di tempat yang sama.
          Promosi dan berita hanya dihantar jika anda bersetuju dalam app,
          paling banyak sekali sehari, dan boleh dimatikan di tempat yang sama.
          Anda boleh mematikan semua pemberitahuan dalam Tetapan iOS melalui
          Pemberitahuan → Simetry.
        </P>
        <P>
          Kami membuang butiran lokasi dan peranti daripada gambar yang anda
          muat naik. Untuk video, kami membuang medan lokasi dan peranti yang
          biasa, tetapi sebahagian data yang dirakam di dalam video itu mungkin
          kekal.
        </P>
      </Section>

      <Section id="sensitive" title="Maklumat sensitif">
        <P>
          Sebahagian perkara yang anda beritahu kami amat sensitif. Jantina anda
          bersama dengan siapa yang anda mahu kenali boleh mendedahkan orientasi
          seksual anda. Agama dan pandangan politik dilindungi undang-undang di
          beberapa negara yang kami khidmati. Sesetengah jawapan profil, seperti
          isu yang anda ambil berat, juga boleh membayangkan kepercayaan anda.
        </P>
        <P>
          Kami menerimanya hanya kerana anda memilih jawapan anda dalam app, dan
          kami menyimpannya berdasarkan persetujuan anda. Untuk agama dan
          pandangan politik anda boleh pilih “Tidak mahu nyatakan”. Kedua-dua
          jawapan itu hanya dilihat oleh anda, dan tidak digunakan untuk
          pemadanan atau penapis.
        </P>
        <P>
          Anda boleh menukar jawapan pada bila-bila masa dalam profil, atau
          menarik balik persetujuan dengan menghantar e-mel kepada kami atau
          memadam akaun anda. Tanpa jantina anda dan siapa yang anda mahu
          kenali, kami tidak boleh menawarkan Date.
        </P>
      </Section>

      <Section id="use" title="Sebab kami menggunakannya">
        <Table
          columns={["Tujuan", "Maklumat yang digunakan", "Asas undang-undang"]}
          rows={[
            [
              "Mengendalikan akaun anda",
              "Log masuk, pengesahan pelajar, semakan umur",
              "Menyediakan perkhidmatan yang anda minta; kewajipan undang-undang untuk menghalang mereka bawah 18 tahun",
            ],
            [
              "Date, sembang dan rancangan",
              "Profil, jawapan peribadi, aktiviti, sembang, rancangan",
              "Menyediakan perkhidmatan yang anda minta; persetujuan anda untuk maklumat sensitif",
            ],
            [
              "Menjaga keselamatan ahli",
              "Laporan, sekatan, had permintaan, keputusan moderasi",
              "Kepentingan sah kami dan ahli lain terhadap keselamatan, serta kewajipan undang-undang",
            ],
            [
              "Keahlian",
              "Rekod pembelian dan keahlian percuma",
              "Menyediakan apa yang anda beli; kewajipan undang-undang",
            ],
            [
              "Memahami perkembangan Simetry",
              "Universiti, pembelian, serta tarikh dan masa pendaftaran, profil, like, match, rancangan, mesej dan perbualan di Simetry Talk, tetapi tidak sekali-kali kandungannya",
              "Kepentingan sah kami untuk mengendalikan dan menambah baik Simetry",
            ],

            [
              "Memberitahu anda tentang Simetry",
              "Universiti dan bahasa anda, serta apa yang berubah pada akaun atau laporan anda",
              "Menyediakan perkhidmatan yang anda minta; kepentingan sah kami untuk memaklumkan anda. Anda boleh menghentikan mesej ini",
            ],
            [
              "Membuka universiti baharu",
              "Permintaan universiti, daripada app atau laman web ini",
              "Persetujuan anda semasa menghantar permintaan",
            ],
            [
              "Menjawab anda dan mematuhi undang-undang",
              "Apa-apa yang berkaitan permintaan anda atau perintah yang sah",
              "Kewajipan undang-undang",
            ],
          ]}
        />
        <P>
          Kami tidak menggunakan maklumat anda untuk pengiklanan, dan kami tidak
          membuat keputusan automatik tentang anda yang mempunyai kesan
          undang-undang atau kesan seserius itu.
        </P>
        <H3>Analitik dalam app</H3>
        <P>
          Kami menggunakan pilihan dan aktiviti anda untuk mencadangkan profil.
          Untuk statistik Prime, kami mengira like, langkauan dan match yang
          dipautkan kepada akaun. Kami menggunakan perbezaan waktu tempatan anda
          daripada UTC untuk mengumpulkan like mengikut hari selama 14 hari.
          Statistik gambar utama dipaparkan selepas sekurang-kurangnya 20
          keputusan. Kami mengira like dan langkauan berdasarkan ID gambar tanpa
          menganalisis kandungan gambar untuk statistik ini.
        </P>
        <P>
          Kami juga mengira bilangan orang yang menyertai, melengkapkan profil,
          match, bersembang dan membeli keahlian, secara keseluruhan dan
          mengikut universiti. Pangkalan data statistik yang berasingan
          menyimpan apa yang diperlukan untuk itu: nombor akaun dalaman,
          universiti, tarikh dan masa, serta pelan, harga, mata wang dan status
          bayaran balik pembelian. Ia tidak menyimpan nama, alamat e-mel, mesej,
          gambar atau jawapan profil. Kami tidak menggunakan syarikat analitik
          untuk ini.
        </P>
      </Section>

      <Section id="visibility" title="Siapa boleh melihat">
        <H3>Orang dalam Date</H3>
        <P>
          Apabila profil anda kelihatan, pelajar di mana-mana universiti di
          Simetry boleh melihatnya, bukan hanya pelajar di universiti anda,
          selagi pilihan anda berdua sepadan dua hala. Mereka melihat nama
          pertama, gambar, universiti, fakulti dan butiran profil yang anda
          tambah. Mereka tidak melihat alamat e-mel anda, siapa yang anda mahu
          kenali, sama ada anda menggunakan Date, agama atau pandangan politik
          anda.
        </P>
        <H3>Like</H3>
        <P>
          Ahli Plus dan Prime boleh melihat profil orang yang menyukai mereka.
          Ahli percuma melihat bilangannya, gambar yang sangat kabur dan
          universiti orang itu. Ahli Prime juga melihat jumlah tentang profil
          mereka sendiri, seperti like bagi setiap gambar dan dari universiti
          mana like datang. Sesebuah universiti hanya dinamakan selepas ia
          menyumbang sekurang-kurangnya tiga like.
        </P>
        <H3>Match anda</H3>
        <P>
          Match boleh bersembang dengan anda, melihat mesej mereka yang mana
          telah anda baca dan terus melihat profil anda walaupun anda
          menyembunyikannya atau mematikan Date. Daripada skrin match, sesiapa
          antara anda boleh berkongsi gambar yang menunjukkan kedua-dua nama
          pertama, gambar utama dan lambang universiti.
        </P>
        <H3>Rancangan Friends</H3>
        <P>
          Orang yang dibenarkan melihat sesuatu rancangan boleh melihat nama
          pertama, gambar utama, universiti, fakulti dan bio hos serta orang di
          dalamnya, termasuk mereka yang tidak menggunakan Date. Ahli sembang
          kumpulan rancangan melihat apa yang anda tulis di situ, reaksi anda
          dan setakat mana anda telah membaca.
        </P>
        <P>
          Sesuatu rancangan boleh dikongsi melalui pautan. Sesiapa yang
          mempunyai pautan itu, walaupun tanpa akaun, boleh melihat tajuk,
          jenis, hari dan baki tempat rancangan itu. Mereka tidak melihat siapa
          yang menyertainya, tempatnya atau universitinya.
        </P>

        <H3>Simetry Talk</H3>
        <P>
          Orang yang berbual dengan anda melihat universiti anda, dan video anda
          jika anda memilih video. Mereka tidak melihat nama, alamat e-mel atau
          profil anda.
        </P>
        <H3>Kawalan anda</H3>
        <List
          items={[
            "Matikan “Paparkan saya di Date” supaya tidak lagi muncul kepada orang baharu. Rancangan yang anda anjurkan kekal kelihatan.",
            "Ahli Prime boleh menghidupkan mod inkognito supaya hanya muncul kepada orang yang mereka sudah like.",
            "Sekat seseorang supaya anda berdua tidak nampak satu sama lain lagi. Dia tidak diberitahu.",
          ]}
        />
        <Note>
          Sesiapa yang boleh melihat sesuatu boleh mengambil tangkapan skrinnya.
          Kongsi hanya apa yang anda rela disimpan orang lain.
        </Note>
      </Section>

      <Section id="moderation" title="Laporan dan moderasi">
        <P>
          Sesuatu laporan mengandungi sebab yang anda pilih, tarikhnya serta
          nombor akaun dalaman anda dan orang yang dilaporkan. Ia tidak termasuk
          mesej atau gambar anda. Orang itu tidak diberitahu siapa yang
          melaporkannya. Kakitangan yang diberi kuasa boleh menolak laporan,
          menyembunyikan profil atau menggantung akaun.
        </P>
        <P>
          Kakitangan yang diberi kuasa boleh mencari ahli melalui nama pertama,
          alamat e-mel atau nombor akaun. Mereka melihat nama pertama, gambar,
          universiti, bio dan jawapan prompt ahli itu, laporan tentangnya dan
          siapa yang membuatnya, tarikh dan status akaun, serta keahliannya.
          Alat kakitangan kami tidak memaparkan like, match, agama, pandangan
          politik atau siapa yang anda mahu kenali. Kami merekodkan setiap kali
          kakitangan mencari, membuka data ahli atau membuat perubahan, serta
          sebabnya apabila mereka menyembunyikan profil, menggantung akaun atau
          memberi keahlian.
        </P>
        <P>
          Bagi Simetry Talk, kakitangan yang diberi kuasa boleh melihat alamat
          e-mel universiti semua orang yang pernah log masuk, siapa yang kata
          akan sertai pada malam itu, siapa yang sedang mencari teman berbual,
          serta siapa yang berbual dengan siapa, bila dan berapa lama. Ini
          digunakan untuk mengendalikan Simetry Talk, memastikannya selamat dan
          melihat cara ia digunakan. Mereka tidak boleh melihat atau mendengar
          perbualan itu. Kami merekodkan apabila kakitangan membaca alamat ini.
        </P>

        <P>
          Simetry boleh menulis kepada anda dalam app, sebagai sembang bernama
          Simetry. Sesetengah mesej adalah automatik, contohnya apabila
          kakitangan kami menukar universiti anda atau telah menyemak laporan
          anda. Yang lain ditulis oleh kakitangan kepada semua orang, sebuah
          negara atau sebuah universiti, tidak sekali-kali kepada seorang yang
          dipilih. Kakitangan melihat siapa yang menerima mesej automatik dan
          sama ada ia telah dibaca, serta berapa orang membaca mesej yang lain.
          Balasannya tidak dibaca oleh sesiapa. Unmatch atau sekat Simetry dalam
          app untuk menghentikan mesej ini.
        </P>
        <P>
          Alat moderasi kami tidak memaparkan mesej peribadi. Mesej tidak
          disulitkan hujung ke hujung, jadi orang yang menjalankan sistem kami
          secara teknikal boleh mencapainya; kami hanya membenarkannya apabila
          perlu untuk memastikan perkhidmatan berfungsi dan selamat, atau
          apabila dikehendaki undang-undang. Kami tidak mengimbas gambar atau
          mesej secara automatik.
        </P>
      </Section>

      <Section id="sharing" title="Pihak lain yang menerima">
        <P>
          Kami tidak menjual atau menyewakan maklumat anda. Selain ahli yang
          diterangkan di atas, pihak berikut menerima sebahagiannya:
        </P>
        <Table
          columns={["Siapa", "Untuk apa"]}
          rows={[
            [
              "Pengehosan",
              "Penyedia pengehosan yang menjalankan pelayan dan pangkalan data kami.",
            ],
            [
              "Storan gambar dan video",
              "Penyedia storan untuk gambar profil, serta gambar dan video yang dihantar dalam sembang.",
            ],
            [
              "Penghantaran e-mel",
              "Perkhidmatan e-mel menghantar kod log masuk dan pengesahan, arahan penetapan semula kata laluan, pemberitahuan bahawa kakitangan kami menukar universiti anda serta berita tentang universiti yang anda tanyakan.",
            ],
            [
              "Apple",
              "Log masuk dengan Apple, pembelian melalui App Store dan penghantaran pemberitahuan pilihan melalui APNs.",
            ],
            [
              "Google",
              "Google Sign-In, penggunaan data seperti yang diterangkan di bawah, serta pembelian dan semakan langganan Google Play pada Android.",
            ],
            [
              "Microsoft",
              "Log masuk dengan Microsoft, jika anda menggunakannya.",
            ],
            [
              "LinkedIn",
              "Log masuk dengan LinkedIn, jika anda menggunakannya.",
            ],
            [
              "Vercel",
              "Menjadi hos laman web ini dan aplikasi web, dan meneruskan apa yang anda hantar daripada kedua-duanya.",
            ],
            [
              "Pihak berkuasa",
              "Polis, mahkamah atau pengawal selia, apabila dikehendaki undang-undang atau untuk melindungi seseorang daripada bahaya serius.",
            ],
          ]}
        />
        <H3>Google Sign-In</H3>
        <P>
          Jika anda log masuk melalui Google, Simetry menggunakan ID akaun,
          e-mel dan nama jika diberikan. Kami tidak meminta akses tambahan
          kepada nombor telefon atau lokasi anda.
        </P>
        <P>
          Pada Android, log masuk diuruskan oleh perkhidmatan Google Play pada
          telefon anda. Pada iOS, dalam manifes privasi SDK log masuknya, Google
          menyenaraikan nama, e-mel, nombor telefon dan anggaran lokasi untuk
          fungsi app, ID peranti dan data penggunaan lain untuk analitik, serta
          ID pengguna dan jenis data lain untuk kedua-duanya. Google menyatakan
          kategori ini dipautkan kepada anda dan tidak digunakan untuk
          penjejakan. Senarai ini tidak menunjukkan data yang dikumpulkan oleh
          Google setiap kali anda log masuk.
        </P>
        <P>
          Apple, Google, Microsoft, LinkedIn dan Vercel mengendalikan maklumat
          di bawah notis privasi mereka sendiri. Jika Simetry digabungkan atau
          dijual, kami akan memberitahu anda sebelum maklumat anda tertakluk
          kepada notis yang lain.
        </P>
      </Section>

      <Section id="transfers" title="Tempat penyimpanan">
        <P>
          Kerana kami berkhidmat untuk pelajar di empat negara, maklumat anda
          berkemungkinan disimpan atau dikendalikan di luar negara tempat anda
          tinggal. Kami menghantarnya ke luar negara hanya apabila destinasi
          melindunginya pada tahap yang setanding, apabila kontrak atau
          perlindungan lain mewajibkannya, atau dengan persetujuan anda,
          sebagaimana dikehendaki undang-undang negara anda.
        </P>
      </Section>

      <Section id="retention" title="Tempoh penyimpanan">
        <Table
          columns={["Maklumat", "Disimpan"]}
          rows={[
            ["Kod log masuk", "30 minit."],
            [
              "Permintaan daripada laman web ini",
              "Sehingga satu tahun, kemudian dipadam secara automatik.",
            ],
            ["Kiraan permintaan kod", "Satu hari."],
            ["Sesi log masuk", "Tujuh hari, atau sehingga anda log keluar."],
            [
              "Siapa berbual dengan siapa di Simetry Talk",
              "30 hari selepas perbualan bermula.",
            ],
            [
              "Malam yang anda kata akan sertai",
              "Satu hari selepas malam itu.",
            ],
            [
              "Pendaftaran pemberitahuan",
              "Kami menyemak sesi anda sebelum menghantar pemberitahuan. Mematikan pemberitahuan atau log keluar tidak memadamkan pendaftaran secara automatik. Pendaftaran boleh diganti atau dipadamkan jika token tidak sah, dan dipadamkan apabila akaun dipadamkan.",
            ],
            [
              "Profil, gambar dan tetapan",
              "Sehingga anda menukar atau membuangnya, atau memadam akaun anda.",
            ],
            ["Like, langkauan dan match", "Sehingga anda memadam akaun anda."],
            [
              "Rancangan Friends",
              "Sehingga hos memadam akaunnya, termasuk rancangan yang sudah tamat atau dibatalkan. Gambar muka rancangan yang dibatalkan dibuang.",
            ],
            [
              "Sembang",
              "Sehingga anda atau orang itu memadam akaun. Unmatch atau menyekat membuang sembang daripada kedua-dua skrin tetapi tidak daripada pelayan kami. Anda belum boleh memadam mesej satu demi satu.",
            ],
            [
              "Mesej daripada Simetry",
              "Sehingga anda memadam akaun anda. Apa yang kami tulis kepada sesuatu kumpulan kekal disimpan, tanpa siapa penerimanya.",
            ],
            ["Laporan tentang akaun aktif", "Selagi akaun itu wujud."],
            [
              "Log kakitangan tentang akaun anda",
              "Selagi akaun anda wujud, dan selama dua tahun selepas anda memadamnya.",
            ],
            [
              "Pangkalan data statistik",
              "Dibina semula daripada rekod semasa, biasanya sekali sehari. Like, match, rancangan dan mesej dikira untuk kira-kira enam bulan.",
            ],
            [
              "Universiti yang dicadangkan sebelum log masuk",
              "Nama dan domain e-mel universiti, tidak dipautkan kepada anda. Kami belum menetapkan tarikh tamatnya.",
            ],
          ]}
        />
        <H3>Apabila anda memadam akaun</H3>
        <P>
          Alamat log masuk dan universiti anda, pautan ke Google, Apple,
          Microsoft atau LinkedIn, profil, gambar, like, langkauan, match,
          sembang, mesej yang anda hantar dalam sembang kumpulan, rancangan yang
          anda anjurkan, permintaan sertai anda, permintaan universiti (termasuk
          yang dihantar melalui laman web ini dengan alamat yang sama) dan rekod
          pembelian yang dipautkan kepada akaun anda dibuang. Sembang satu lawan
          satu turut hilang bagi orang itu. Pangkalan data statistik menyusul
          apabila ia dibina semula. Ini tidak boleh dibuat asal.
        </P>
        <P>
          Untuk memproses kemas kini langganan mengikut urutan, kami boleh
          menyimpan ID transaksi Apple, masa peristiwa, pengecam app dan
          persekitaran App Store serta status pembatalan secara berasingan tanpa
          ID akaun Simetry.
        </P>
        <P>
          Supaya memadam akaun bukan jalan untuk mengelak sekatan atau laporan,
          kami menyimpan perkara berikut selama <strong>dua tahun</strong>,
          kemudian memadamnya secara automatik:
        </P>
        <List
          items={[
            "cap jari berkunci yang dirawakkan bagi alamat universiti anda, yang tidak boleh dibaca semula sebagai alamat itu;",
            "sekatan yang anda buat dan sekatan terhadap anda, dipautkan kepada nombor akaun dalaman lama anda;",
            "kaitan antara laporan tentang anda dengan nombor itu;",
            "sama ada kakitangan kami menyembunyikan profil anda, dan log kakitangan tentang nombor itu.",
          ]}
        />
        <P>
          Jika masih ada laporan terbuka tentang anda semasa anda memadam akaun,
          kami juga menyimpan salinan nama pertama, universiti, bio dan gambar
          utama anda. Hanya kakitangan yang diberi kuasa boleh melihatnya, untuk
          memutuskan laporan itu. Kami memadamnya apabila laporan terbuka
          terakhir tentang anda selesai, atau <strong>30 hari</strong> selepas
          anda memadam akaun, yang mana lebih awal. Jika anda kembali sebelum
          itu, salinan ini kekal bersama laporan sepanjang baki 30 hari
          tersebut.
        </P>
        <P>
          Jika anda kembali dalam tempoh dua tahun dengan alamat universiti yang
          sama, sekatan dan laporan itu, serta sebarang keputusan menyembunyikan
          profil anda, terpakai pada akaun baharu anda. Selepas dua tahun,
          laporan yang tinggal mengandungi sebab, tarikh, keputusan, kakitangan
          yang memutuskannya, nombor laporan dan nombor akaun orang yang
          membuatnya, jika mereka masih ahli. Ia tidak lagi merujuk kepada anda.
          Kami juga menyimpan nombor akaun dalaman lama anda secara berasingan,
          sebagai bukti akaun itu telah dipadam.
        </P>
      </Section>

      <Section id="rights" title="Pilihan dan hak anda">
        <P>
          Dalam app anda boleh mengubah atau membuang gambar dan jawapan,
          menyembunyikan profil, nyahsekat orang dan memadam akaun (Profil,
          kemudian Tetapan, kemudian Padam akaun).
        </P>
        <P>
          Bergantung pada tempat tinggal anda, anda juga boleh meminta kami
          memberi akses atau salinan maklumat anda, membetulkannya, memadamnya,
          mengehadkan atau menghentikan penggunaannya, memindahkannya ke
          perkhidmatan lain, atau menarik balik persetujuan anda. E-mel{" "}
          <Mail address={operator.privacyEmail} /> daripada alamat e-mel Simetry
          anda. Kami mungkin perlu menyemak bahawa permintaan itu daripada anda,
          dan ia percuma melainkan undang-undang membenarkan bayaran yang
          munasabah.
        </P>
        <P>
          Menarik balik persetujuan tidak membatalkan apa yang telah dibuat
          sebelumnya, dan boleh bermakna kami tidak lagi dapat menyediakan
          sebahagian perkhidmatan.
        </P>
      </Section>

      <Section id="countries" title="Negara anda">
        <H3>Indonesia</H3>
        <P>
          Undang-Undang No. 27 Tahun 2022 tentang Perlindungan Data Peribadi
          terpakai. Anda berhak mendapat maklumat, akses dan salinan,
          pembetulan, penamatan pemprosesan dan pemadaman, menarik balik
          persetujuan, membantah keputusan automatik, sekatan pemprosesan, mudah
          alih data dan pampasan. Kami bertindak ke atas permintaan akses,
          pembetulan, sekatan dan penarikan persetujuan dalam 3 × 24 jam. Jika
          data anda terdedah, kami memaklumkan anda dan pihak berkuasa secara
          bertulis dalam 3 × 24 jam. Anda boleh membuat aduan kepada Kementerian
          Komunikasi dan Digital (Komdigi) atau pihak berkuasa perlindungan data
          peribadi apabila ia mula beroperasi.
        </P>
        <H3>Singapura</H3>
        <P>
          Personal Data Protection Act 2012 terpakai. Anda boleh meminta akses
          dan pembetulan, serta menarik balik persetujuan. Kami membalas secepat
          mungkin; jika kami perlukan lebih daripada 30 hari, kami beritahu bila
          jawapan boleh dijangka. Anda boleh membuat aduan kepada Personal Data
          Protection Commission di{" "}
          <A href="https://www.pdpc.gov.sg">pdpc.gov.sg</A>.
        </P>
        <H3>Malaysia</H3>
        <P>
          Akta Perlindungan Data Peribadi 2010, seperti yang dipinda pada 2024,
          terpakai. Anda boleh meminta akses dan pembetulan, yang kami jawab
          dalam 21 hari, menarik balik persetujuan, meminta kami menghentikan
          pemprosesan yang menyebabkan kerosakan atau tekanan, dan, jika boleh
          dari segi teknikal, meminta data anda dihantar ke perkhidmatan lain.
          Anda boleh membuat aduan kepada Pesuruhjaya Perlindungan Data Peribadi
          di <A href="https://www.pdp.gov.my">pdp.gov.my</A>.
        </P>
        <H3>Australia</H3>
        <P>
          Kami mengendalikan maklumat anda selaras dengan Privacy Act 1988 dan
          Australian Privacy Principles. Anda boleh meminta akses dan
          pembetulan, serta mengadu kepada kami tentang cara kami mengendalikan
          maklumat anda; kami membalas dalam 30 hari. Jika anda tidak berpuas
          hati, anda boleh menghubungi Office of the Australian Information
          Commissioner di <A href="https://www.oaic.gov.au">oaic.gov.au</A>.
        </P>
      </Section>

      <Section id="security" title="Keselamatan">
        <P>
          Sambungan ke Simetry disulitkan. Kod log masuk dan kunci sesi disimpan
          dalam bentuk yang dirawakkan, telefon anda menyimpan log masuk dalam
          storan selamatnya, dan setiap bahagian sistem kami menyemak apa yang
          anda dibenarkan lihat. Tiada sistem yang selamat sepenuhnya. Jika
          sesuatu pencerobohan berkemungkinan memudaratkan anda, kami akan
          memberitahu anda dan pihak berkuasa berkaitan sebagaimana dikehendaki
          undang-undang.
        </P>
      </Section>

      <Section id="age" title="Umur">
        <P>
          Simetry hanya untuk orang berumur 18 tahun ke atas. Jika anda rasa
          seorang ahli berumur bawah 18 tahun, laporkan dan pilih “Bawah 18
          tahun”, atau e-mel <Mail address={operator.privacyEmail} />. Kami
          menggantung akaun milik sesiapa yang berumur bawah 18 tahun. Lihat{" "}
          <A href="/child-safety">standard keselamatan kanak-kanak</A> kami.
        </P>
      </Section>

      <Section id="website" title="Laman web ini">
        <P>
          {waitlistOpen
            ? "Laman web ini tiada akaun. Satu-satunya borang, di bahagian Kampus, meminta alamat e-mel anda dan domain e-mel universiti, supaya kami boleh memaklumkan anda apabila universiti itu ditambah. Maklumat itu hanya digunakan untuk tujuan tersebut dan disimpan paling lama setahun. Supaya borang tidak disalahgunakan, kami mengira seketika bilangan permintaan bagi setiap alamat rangkaian."
            : "Laman web ini tiada akaun atau borang."}{" "}
          Ia mengingati dalam storan sesi pelayar anda bahawa anda telah melihat
          animasi pembukaan, supaya tidak dimainkan semula dalam tab yang sama.
          Ia dipaparkan dalam bahasa Inggeris melainkan anda memilih bahasa
          lain; satu kuki kemudian mengingati pilihan itu selama setahun. Kami
          tidak menetapkan kuki lain dan tidak menggunakan analitik atau iklan.
          Penyedia hos web kami, Vercel, mungkin menyimpan log pelayan biasa,
          seperti alamat rangkaian dan jenis pelayar anda. Orang dan perbualan
          dalam gambar di laman ini hanyalah contoh.
        </P>
        <P>
          Aplikasi web Simetry, tempat anda boleh log masuk, menggunakan kuki
          hanya supaya anda kekal log masuk, untuk menyelesaikan pendaftaran
          atau log masuk, dan untuk mengingati bahasa anda. Kami tidak
          menetapkan kuki analitik atau pengiklanan di situ. Jika log masuk
          dengan Google ditawarkan di situ, butangnya dimuatkan daripada Google.
        </P>
      </Section>

      <Section id="changes" title="Perubahan dan hubungan">
        <P>
          Apabila kami mengubah notis ini, kami mengemas kini tarikh di atas.
          Jika perubahan itu penting, kami memberitahu anda melalui e-mel atau
          dalam app sebelum ia terpakai.
        </P>
        <P>
          Soalan atau aduan: <Mail address={operator.privacyEmail} />. Lihat
          juga <A href="/community">garis panduan komuniti</A> dan{" "}
          <A href="/support">Bantuan</A>.
        </P>
      </Section>
    </>
  ),
};
