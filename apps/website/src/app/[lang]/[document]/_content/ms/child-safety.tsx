import { A, List, Mail, P, Section } from "../../_components/blocks";
import { lastUpdated, operator } from "../operator";
import type { DocumentPage } from "../types";

export const childSafety: DocumentPage = {
  title: "Standard keselamatan kanak-kanak",
  description:
    "Standard Simetry terhadap penderaan dan eksploitasi seksual kanak-kanak, cara melaporkannya dan tindakan kami.",
  lead: "Simetry adalah untuk orang dewasa. Kami tidak bertolak ansur dengan penderaan dan eksploitasi seksual kanak-kanak (CSAE) dalam apa-apa bentuk.",
  status: (
    <>
      Kemas kini terakhir {lastUpdated.ms}. Standard ini terpakai pada app
      Simetry: Uni Dating & Friends, aplikasi web dan laman web ini. Halaman ini
      ialah terjemahan <A href="/en/child-safety">versi bahasa Inggeris</A>.
    </>
  ),
  contents: [
    ["age", "Tiada sesiapa bawah 18"],
    ["banned", "Apa yang dilarang"],
    ["report", "Cara melapor"],
    ["action", "Tindakan kami"],
    ["contact", "Hubungi kami"],
  ],
  body: (
    <>
      <Section id="age" title="Tiada sesiapa bawah 18">
        <P>
          Simetry hanya untuk pelajar universiti berumur 18 tahun ke atas. Kami
          meminta tarikh lahir semasa akaun dibuat, dan pelayan kami menolak
          sesiapa yang berumur bawah 18 tahun. Date, Friends dan sembang juga
          memerlukan e-mel universiti yang disahkan.
        </P>
        <P>
          Jika kami mendapat tahu sesuatu akaun milik seseorang yang berumur
          bawah 18 tahun, kami menggantungnya.
        </P>
      </Section>
      <Section id="banned" title="Apa yang dilarang">
        <P>
          Perkara berikut tidak pernah dibenarkan di Simetry, sama ada dalam
          gambar, profil, mesej, rancangan atau di mana-mana:
        </P>
        <List
          items={[
            "Bahan penderaan seksual kanak-kanak (CSAM) dalam apa-apa bentuk, termasuk imej yang dilukis, disunting atau dijana komputer.",
            "Apa-apa yang menseksualkan orang bawah 18 tahun.",
            "Pengantunan: mendekati kanak-kanak untuk tujuan seksual.",
            "Mengugut kanak-kanak, atau memaksa mereka memberi imej seksual, wang atau apa-apa lagi.",
            "Menawarkan, meminta atau mengatur hubungan seks dengan kanak-kanak, atau pemerdagangan kanak-kanak.",
            "Memautkan, meminta, memuji atau berkongsi bahan sedemikian, atau menerangkan cara mencarinya.",
          ]}
        />
      </Section>
      <Section id="report" title="Cara melapor">
        <P>
          Dalam app, buka profil orang itu, sembang anda atau rancangan itu dan
          ketik ikon bendera. Pilih “Bawah 18 tahun” atau “Kandungan tidak
          sesuai”. Anda tidak perlu keluar daripada app, dan orang itu tidak
          diberitahu.
        </P>
        <P>
          Anda juga boleh menulis kepada{" "}
          <Mail address={operator.supportEmail} />, sama ada anda mempunyai
          akaun atau tidak. Nyatakan nama pada profil, universitinya dan apa
          yang anda lihat. Tolong jangan hantar imej itu kepada kami.
        </P>
        <P>
          Jika seorang kanak-kanak sedang dalam bahaya, hubungi polis dahulu.{" "}
          <A href="/support#emergency">
            Nombor bagi setiap negara ada di sini.
          </A>{" "}
          Di Australia anda juga boleh melapor kepada eSafety Commissioner di{" "}
          <A href="https://www.esafety.gov.au/report">esafety.gov.au/report</A>.
        </P>
      </Section>
      <Section id="action" title="Tindakan kami">
        <P>
          Apabila kami mendapat tahu tentang penderaan atau eksploitasi seksual
          kanak-kanak di Simetry, kami:
        </P>
        <List
          items={[
            "membuang bahan itu dan menggantung akaun tersebut;",
            "melaporkannya kepada polis atau pihak berkuasa berkaitan, sebagaimana dikehendaki undang-undang;",
            "menyimpan rekod yang diperlukan pihak berkuasa, tidak lebih lama daripada yang dibenarkan undang-undang;",
            "mematuhi undang-undang perlindungan kanak-kanak di negara tempat Simetry ditawarkan.",
          ]}
        />
        <P>
          Alat moderasi kami tidak memaparkan mesej peribadi dan kami tidak
          mengimbasnya secara automatik, jadi laporan anda penting.{" "}
          <A href="/privacy#visibility">Notis privasi</A> menerangkan apa yang
          boleh kami lihat.
        </P>
      </Section>
      <Section id="contact" title="Hubungi kami">
        <P>
          Soalan tentang standard ini, daripada ahli, ibu bapa, pihak berkuasa
          atau gedung aplikasi, boleh dihantar kepada{" "}
          <Mail address={operator.supportEmail} />. Kami membalas dalam{" "}
          {operator.replyDays} hari bekerja.
        </P>
      </Section>
    </>
  ),
};
