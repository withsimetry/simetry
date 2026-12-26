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
  title: "Terma perkhidmatan",
  description:
    "Perjanjian penggunaan Simetry: siapa boleh sertai, kandungan anda, keahlian, keselamatan dan menamatkan akaun.",
  lead: "Perjanjian antara anda dan Simetry apabila anda menggunakan app dan laman web ini.",
  status: (
    <>
      Kemas kini terakhir {lastUpdated.ms}. Simetry belum dilancarkan; terma ini
      berkuat kuasa apabila app dibuka. Halaman ini ialah terjemahan{" "}
      <A href="/en/terms">versi bahasa Inggeris</A>.
    </>
  ),
  top: (
    <Highlights
      items={[
        {
          title: "18 tahun ke atas, pelajar sahaja",
          body: "Anda perlukan e-mel universiti sendiri untuk menggunakan Date, Friends dan sembang.",
        },
        {
          title: "Keahlian diperbaharui sendiri",
          body: "Batalkan dalam tetapan langganan App Store. Memadam akaun tidak membatalkan keahlian.",
        },
        {
          title: "Berjumpa dengan berhati-hati",
          body: "Kami tidak menyemak dokumen pengenalan atau rekod jenayah.",
        },
        {
          title: "Keluar bila-bila masa",
          body: "Anda boleh memadam akaun anda dalam app.",
        },
      ]}
    />
  ),
  contents: [
    ["about", "Tentang terma ini"],
    ["join", "Siapa boleh guna Simetry"],
    ["account", "Akaun anda"],
    ["content", "Kandungan anda"],
    ["rules", "Peraturan"],
    ["safety", "Keselamatan"],
    ["plans", "Rancangan Friends"],
    ["memberships", "Plus dan Prime"],
    ["ending", "Menamatkan akaun"],
    ["service", "Perkhidmatan"],
    ["liability", "Tanggungjawab kami"],
    ["apple", "App daripada Apple"],
    ["changes", "Perubahan dan hubungan"],
  ],
  body: (
    <>
      <Section id="about" title="Tentang terma ini">
        <P>
          Terma ini terpakai pada aplikasi mudah alih Simetry dan laman web ini.
          “Kami” bermaksud pengendali Simetry. Dengan membuat akaun atau
          menggunakan Simetry, anda bersetuju dengan terma ini dan{" "}
          <A href="/community">garis panduan komuniti</A>. Jika tidak bersetuju,
          jangan gunakan Simetry. Cara kami mengendalikan maklumat anda ada
          dalam <A href="/privacy">notis privasi</A>.
        </P>
      </Section>

      <Section id="join" title="Siapa boleh guna Simetry">
        <List
          items={[
            "Anda mesti berumur 18 tahun ke atas.",
            "Untuk menggunakan Date, Friends dan sembang, anda mesti pelajar universiti dan mengesahkan e-mel universiti anda sendiri.",
            "Seorang satu akaun.",
            "Jika akaun anda kami gantung, jangan buat akaun lain.",
          ]}
        />
      </Section>

      <Section id="account" title="Akaun anda">
        <P>
          Anda log masuk dengan kod yang dihantar ke e-mel anda, atau dengan
          Google, Apple, Microsoft atau LinkedIn. Jangan kongsi e-mel atau akaun
          itu. Anda bertanggungjawab atas apa yang dilakukan dengan akaun
          Simetry anda. Beritahu kami jika anda rasa orang lain menggunakannya.
        </P>
        <P>Maklumat tentang diri anda mesti benar dan terkini.</P>
      </Section>

      <Section id="content" title="Kandungan anda">
        <P>
          Gambar, tulisan, rancangan dan mesej anda kekal milik anda. Anda
          memberi kami kebenaran bukan eksklusif dan percuma untuk menyimpan,
          menyalin, mengubah saiz dan memaparkannya kepada orang yang dibenarkan
          oleh tetapan dan pilihan anda, hanya untuk menjalankan dan melindungi
          Simetry.
        </P>
        <P>
          Kebenaran itu tamat apabila kandungan atau akaun anda dipadam, kecuali
          apa yang telah disimpan orang lain dan rekod yang menurut{" "}
          <A href="/privacy#retention">notis privasi</A> kami simpan.
        </P>
        <P>
          Muat naik hanya apa yang anda berhak gunakan. Kami boleh
          menyembunyikan atau membuang kandungan yang melanggar terma ini atau
          undang-undang. Sebelum kandungan profil atau rancangan diterbitkan,
          penyedia moderasi luaran menyemak teks dan gambar yang berkaitan.
          Semakan ini tidak mengimbas sembang peribadi secara automatik. Lihat
          <A href="/privacy#moderation">notis privasi</A> untuk butirannya.
        </P>
      </Section>

      <Section id="rules" title="Peraturan">
        <P>
          Ikut <A href="/community">garis panduan komuniti</A>; ia sebahagian
          daripada terma ini. Anda juga tidak boleh:
        </P>
        <List
          items={[
            "menyalin, mengikis atau mengumpul maklumat atau kandungan ahli;",
            "menggunakan bot, skrip atau automasi lain;",
            "memintas had, sekatan atau keselamatan;",
            "membongkar app atau perkhidmatannya, kecuali jika dibenarkan undang-undang;",
            "menggunakan Simetry untuk menjual atau mengiklankan apa-apa.",
          ]}
        />
      </Section>

      <Section id="safety" title="Keselamatan">
        <P>
          Kami menyemak bahawa ahli boleh membaca alamat e-mel universiti, dan
          bahawa tarikh lahir yang diberinya menunjukkan umur 18 tahun ke atas.
          Kami tidak menyemak dokumen pengenalan atau rekod jenayah, dan tidak
          menjamin kelakuan sesiapa.
        </P>
        <P>
          Anda yang menentukan dengan siapa anda berbual dan berjumpa, dan anda
          bertanggungjawab atas keselamatan serta kelakuan anda sendiri. Simetry
          bukan perkhidmatan kecemasan.{" "}
          <A href="/support#emergency">Nombor kecemasan ada di Bantuan.</A>
        </P>
      </Section>

      <Section id="plans" title="Rancangan Friends">
        <P>
          Rancangan dibuat dan dijalankan oleh ahli, bukan oleh kami. Kami tidak
          menganjurkan, menyelia atau menginsuranskannya, dan tidak menerima
          atau memegang wang untuknya. Hos menentukan siapa yang menyertai. Kos
          aktiviti ialah urusan mereka yang mengambil bahagian.
        </P>
      </Section>

      <Section id="memberships" title="Plus dan Prime">
        <P>
          Simetry percuma digunakan dengan had harian dan had lain. Plus dan
          Prime ialah keahlian berbayar pilihan yang menambah ciri; lihat{" "}
          <A href="/support#membership">apa yang ada dalam setiap satu</A>.
          Keahlian belum boleh dibeli sebelum pelancaran.
        </P>
        <List
          items={[
            "Keahlian dijual untuk satu bulan atau tiga bulan melalui App Store milik Apple. Harga dan tempohnya ditunjukkan sebelum anda membeli.",
            "Keahlian diperbaharui secara automatik pada harga dan tempoh yang sama sehingga anda membatalkannya. Batalkan dalam tetapan langganan App Store, sekurang-kurangnya 24 jam sebelum tempoh semasa tamat.",
            "Memadam app atau akaun tidak membatalkan keahlian, begitu juga penggantungan.",
            "Apple menerima bayaran dan menguruskan bayaran balik, di bawah termanya sendiri. Ini tidak mengehadkan hak anda di bawah undang-undang pengguna.",
            "Ciri dan had boleh berubah. Jika perubahan menghilangkan sesuatu yang penting yang telah anda bayar, kami memberitahu anda terlebih dahulu.",
          ]}
        />
      </Section>

      <Section id="ending" title="Menamatkan akaun">
        <P>
          Anda boleh memadam akaun pada bila-bila masa di Profil, Tetapan, Padam
          akaun. <A href="/privacy#retention">Notis privasi menerangkan</A> apa
          yang dibuang dan apa yang disimpan.
        </P>
        <P>
          Kami boleh menyembunyikan profil anda atau menggantung akaun anda jika
          anda melanggar terma ini atau undang-undang, atau membahayakan orang
          lain. Kami tidak perlu memberi amaran terlebih dahulu jika orang lain
          terancam. Jika anda rasa kami silap, e-mel{" "}
          <Mail address={operator.supportEmail} />.
        </P>
      </Section>

      <Section id="service" title="Perkhidmatan">
        <P>
          Kami boleh menambah, mengubah atau membuang ciri, atau menutup
          Simetry. Jika menutupnya, kami memberitahu terlebih dahulu jika boleh.
        </P>
        <P>
          Kami berusaha memastikan Simetry terus berjalan dan selamat, tetapi
          tidak berjanji ia sentiasa tersedia atau bebas ralat, atau anda akan
          mendapat like, match atau tempat dalam rancangan.
        </P>
      </Section>

      <Section id="liability" title="Tanggungjawab kami">
        <P>
          Setakat yang dibenarkan undang-undang, kami tidak bertanggungjawab
          atas perbuatan ahli, dalam talian atau bersemuka, atau atas kerugian
          yang bukan akibat yang boleh dijangka secara munasabah daripada
          pelanggaran kami terhadap terma ini atau kegagalan kami mengambil
          penjagaan yang munasabah.
        </P>
        <P>
          Tiada apa dalam terma ini mengehadkan liabiliti yang tidak boleh
          dihadkan oleh undang-undang, seperti atas penipuan atau atas kematian
          atau kecederaan akibat kecuaian. Tiada apa yang mengurangkan hak anda
          di bawah undang-undang negara tempat anda tinggal, termasuk
          undang-undang pengguna, atau hak anda membuat aduan kepada mahkamah,
          tribunal atau pengawal selia di sana.
        </P>
      </Section>

      <Section id="apple" title="App daripada Apple">
        <P>
          App untuk iPhone dilesenkan kepada anda di bawah{" "}
          <A href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
            perjanjian lesen standard Apple
          </A>
          . Apple bukan pihak dalam terma ini dan tidak bertanggungjawab atas
          perkhidmatan Simetry.
        </P>
      </Section>

      <Section id="changes" title="Perubahan dan hubungan">
        <P>
          Apabila kami mengubah terma ini, tarikh di atas dikemas kini. Jika
          perubahan itu penting, kami memberitahu anda melalui e-mel atau dalam
          app sebelum ia berkuat kuasa. Jika tidak bersetuju, berhenti
          menggunakan Simetry, batalkan keahlian anda dan padam akaun anda.
        </P>
        <P>
          Soalan atau aduan: <Mail address={operator.supportEmail} />. Untuk hal
          lain: <Mail address={operator.generalEmail} />. Hubungi kami dahulu,
          supaya kami boleh cuba menyelesaikannya.
        </P>
      </Section>
    </>
  ),
};
