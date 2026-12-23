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
  title: "Garis panduan komuniti",
  description:
    "Peraturan yang dipersetujui semua orang di Simetry, apa yang tidak dibenarkan dan apa yang berlaku apabila peraturan dilanggar.",
  lead: "Berbaik itu hebat. Inilah peraturan untuk semua orang di Simetry, dalam Date, dalam sembang dan dalam rancangan Friends.",
  status: (
    <>
      Kemas kini terakhir {lastUpdated.ms}. Anda menerima tiga janji di bawah
      dalam app sebelum membuat profil. Halaman ini ialah terjemahan{" "}
      <A href="/en/terms">versi bahasa Inggeris</A>.
    </>
  ),
  top: (
    <Highlights
      items={[
        {
          title: "Berbaik hati",
          body: "Layan orang sebagaimana anda mahu dilayan. Melangkau tidak mengapa; mengganggu tidak boleh.",
        },
        {
          title: "Jadi diri sendiri",
          body: "Guna gambar sendiri dan jujur tentang siapa anda.",
        },
        {
          title: "Bersuara",
          body: "Anda boleh sekat atau lapor sesiapa, pada bila-bila masa, daripada profil mereka atau sembang anda.",
        },
      ]}
    />
  ),
  contents: [
    ["who", "Siapa boleh sertai"],
    ["honest", "Jadi diri sendiri"],
    ["respect", "Hormat dan persetujuan"],
    ["not-allowed", "Apa yang tidak dibenarkan"],
    ["privacy", "Privasi orang lain"],
    ["plans", "Rancangan Friends"],
    ["first-meetings", "Berjumpa secara bersemuka"],
    ["reporting", "Lapor dan sekat"],
    ["enforcement", "Apa yang berlaku seterusnya"],
  ],
  body: (
    <>
      <Section id="who" title="Siapa boleh sertai">
        <List
          items={[
            "Anda mesti berumur 18 tahun ke atas. Tiada pengecualian.",
            "Anda mesti pelajar universiti dan mengesahkan e-mel universiti anda sendiri untuk menggunakan Date, Friends dan sembang.",
            "Satu orang, satu akaun. Jangan pinjamkan akaun atau alamat e-mel universiti anda kepada sesiapa.",
          ]}
        />
      </Section>

      <Section id="honest" title="Jadi diri sendiri">
        <List
          items={[
            "Guna nama pertama sendiri dan gambar terkini diri anda. Jelaskan yang mana satu anda dalam gambar.",
            "Jujur tentang umur, jantina, universiti dan fakulti anda.",
            "Jangan menyamar sebagai orang lain, universiti, kakitangannya atau Simetry.",
            "Tiada akaun palsu, dibeli, dikongsi atau automatik.",
          ]}
        />
      </Section>

      <Section id="respect" title="Hormat dan persetujuan">
        <P>
          Match bermaksud dua orang terbuka untuk berbual. Ia bukan kebenaran
          untuk perkara lain.
        </P>
        <List
          items={[
            "Tanya dahulu sebelum memindahkan perbualan ke tempat lain, meminta nombor atau mengajak berjumpa, dan terima jawapannya.",
            "Tidak dibalas pun satu jawapan. Jangan terus menghantar mesej.",
            "Persetujuan untuk apa-apa yang bersifat seksual mesti jelas dan tanpa paksaan, dan boleh ditarik balik pada bila-bila masa.",
            "Jika seseorang unmatch atau menyekat anda, jangan cari mereka di tempat lain, melalui akaun lain atau melalui kawan mereka.",
          ]}
        />
      </Section>

      <Section id="not-allowed" title="Apa yang tidak dibenarkan">
        <H3>Penderaan dan kebencian</H3>
        <List
          items={[
            "Gangguan, buli, mengekori, ugutan atau menggalakkan keganasan atau mencederakan diri.",
            "Penghinaan atau diskriminasi kerana kaum, etnik, agama, kewarganegaraan, jantina, orientasi seksual, ketidakupayaan atau rupa.",
          ]}
        />
        <H3>Kandungan seksual</H3>
        <List
          items={[
            "Kebogelan atau gambar seksual yang jelas pada profil dan gambar muka rancangan.",
            "Gambar, video atau mesej seksual yang dihantar kepada orang yang tidak memintanya.",
            "Menyebarkan atau mengugut untuk menyebarkan imej intim sesiapa, termasuk menggunakannya untuk meminta wang atau lebih banyak imej.",
            "Apa-apa yang menseksualkan atau melibatkan orang bawah 18 tahun. Kami melaporkannya kepada pihak berkuasa.",
          ]}
        />
        <H3>Penipuan dan perniagaan</H3>
        <List
          items={[
            "Meminta wang, hadiah, pinjaman, kata laluan, kod atau butiran bank.",
            "Tawaran pelaburan atau kripto, khidmat seksual berbayar, iklan, pengambilan orang atau mempromosikan akaun lain.",
          ]}
        />
        <H3>Menyalahi undang-undang dan memudaratkan</H3>
        <List
          items={[
            "Apa-apa yang melanggar undang-undang di tempat anda, termasuk menjual dadah atau senjata.",
            "Gambar, kata-kata atau fail yang anda tiada hak untuk guna.",
            "Menyalin atau mengumpul maklumat ahli lain, atau cuba mengelak had, sekatan atau langkah keselamatan.",
          ]}
        />
      </Section>

      <Section id="privacy" title="Privasi orang lain">
        <List
          items={[
            "Jangan kongsi gambar, mesej, butiran hubungan atau lokasi seseorang tanpa kebenaran mereka.",
            "Jangan dedahkan bahawa seseorang menggunakan Simetry, siapa yang mereka like atau orientasi seksual mereka.",
            "Gambar match menunjukkan anda berdua. Tanya match anda sebelum memuat naiknya.",
          ]}
        />
      </Section>

      <Section id="plans" title="Rancangan Friends">
        <P>Rancangan adalah untuk buat perkara sebenar bersama pelajar lain.</P>
        <List
          items={[
            "Terangkan rancangan dengan jujur, termasuk sebarang kos.",
            "Jangan guna rancangan untuk menjual, merekrut atau mengumpul butiran orang.",
            "Hos menentukan siapa yang menyertai. Terima jika ditolak.",
            "Sembang kumpulan mengikut peraturan yang sama dengan sembang peribadi.",
            "Hadir, atau keluar daripada rancangan supaya orang lain boleh ganti tempat anda.",
          ]}
        />
      </Section>

      <Section id="first-meetings" title="Berjumpa secara bersemuka">
        <P>
          Simetry menyemak bahawa seorang ahli boleh membaca alamat e-mel
          universiti. Ia tidak menyemak dokumen pengenalan atau rekod jenayah,
          dan lencana pelajar bukan jaminan tentang tingkah laku seseorang.
          Berhati-hati.
        </P>
        <List
          items={[
            "Berjumpa di tempat awam, dan beritahu kawan ke mana anda pergi dan dengan siapa.",
            "Aturkan sendiri cara pergi dan balik.",
            "Sentiasa jaga minuman dan barang anda.",
            "Jangan hantar wang, walaupun alasannya kedengaran mendesak.",
            "Anda boleh ubah fikiran dan beredar pada bila-bila masa.",
          ]}
        />
        <Note>
          Dalam bahaya sekarang? Hubungi perkhidmatan kecemasan dahulu.{" "}
          <A href="/support#emergency">
            Nombor bagi setiap negara ada di sini.
          </A>
        </Note>
      </Section>

      <Section id="reporting" title="Lapor dan sekat">
        <P>
          Buka profil orang itu, sembang anda atau rancangan, dan ketik bendera.
          Sebabnya ialah Gangguan, Menyamar sebagai orang lain, Bawah 18 tahun,
          Kandungan tidak sesuai dan Lain-lain. Orang itu tidak diberitahu
          bahawa anda melaporkan atau menyekat mereka.
        </P>
        <List
          items={[
            "Melapor memberitahu kami tentang seseorang. Ia tidak menyekat mereka.",
            "Menyekat bermaksud anda berdua tidak nampak satu sama lain lagi, dan match anda tamat.",
            "Laporan tidak melampirkan mesej anda, jadi simpan tangkapan skrin kejadian. Ambil sebelum menyekat atau unmatch, kerana sembang akan hilang.",
            "Laporkan dengan jujur. Jangan guna laporan untuk membalas dendam.",
          ]}
        />
      </Section>

      <Section id="enforcement" title="Apa yang berlaku seterusnya">
        <P>
          Apabila laporan atau bukti lain menunjukkan peraturan dilanggar, kami
          boleh menyembunyikan profil daripada Date atau menggantung akaun. Kes
          serius boleh dilaporkan kepada polis atau pihak berkuasa lain. Kami
          tidak perlu memberi amaran dahulu apabila orang lain berisiko.
        </P>
        <P>
          Memadam akaun dan mendaftar semula dengan alamat universiti yang sama
          tidak membuang sekatan atau profil tersembunyi selama dua tahun.
        </P>
        <P>
          Jika anda rasa keputusan tentang akaun anda salah,{" "}
          {operator.supportEmail ? (
            <>
              e-mel <Mail address={operator.supportEmail} /> daripada alamat
              e-mel Simetry anda dan beritahu sebabnya. Kami akan menyemaknya
              semula.
            </>
          ) : (
            "anda boleh meminta kami menyemaknya semula. Alamat untuk itu akan diterbitkan di sini sebelum app dibuka."
          )}{" "}
          Cara kami mengendalikan maklumat anda ada dalam{" "}
          <A href="/privacy">notis privasi</A>.
        </P>
      </Section>
    </>
  ),
};
