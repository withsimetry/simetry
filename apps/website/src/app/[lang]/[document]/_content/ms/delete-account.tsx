import { A, List, Mail, P, Section } from "../../_components/blocks";
import { lastUpdated, operator } from "../operator";
import type { DocumentPage } from "../types";

export const deleteAccount: DocumentPage = {
  title: "Padam akaun anda",
  description:
    "Cara memadam akaun dan data Simetry, dalam app atau melalui e-mel, serta apa yang dibuang dan disimpan.",
  lead: "Cara memadam akaun anda dalam app Simetry: Uni Dating & Friends, dengan atau tanpa app.",
  status: (
    <>
      Kemas kini terakhir {lastUpdated.ms}. Akaun yang dipadam tidak boleh
      dikembalikan. Halaman ini ialah terjemahan{" "}
      <A href="/en/delete-account">versi bahasa Inggeris</A>.
    </>
  ),
  contents: [
    ["membership", "Batalkan keahlian anda dahulu"],
    ["in-app", "Padam dalam app"],
    ["by-email", "Padam tanpa app"],
    ["removed", "Apa yang dibuang"],
    ["kept", "Apa yang kami simpan"],
    ["some", "Padam sebahagian data sahaja"],
  ],
  body: (
    <>
      <Section id="membership" title="Batalkan keahlian anda dahulu">
        <P>
          Memadam akaun atau app tidak membatalkan Plus atau Prime. Jika anda
          mempunyai keahlian, batalkan di tempat anda membelinya: dalam{" "}
          <A href="https://apps.apple.com/account/subscriptions">
            langganan App Store
          </A>{" "}
          atau{" "}
          <A href="https://play.google.com/store/account/subscriptions">
            langganan Google Play
          </A>
          .
        </P>
      </Section>
      <Section id="in-app" title="Padam dalam app">
        <List
          ordered
          items={[
            "Buka Simetry, kemudian pergi ke Profil dan Tetapan.",
            "Ketik Padam akaun.",
            "Baca apa yang dibuang, kemudian sahkan.",
          ]}
        />
      </Section>
      <Section id="by-email" title="Padam tanpa app">
        <P>
          Jika anda tidak boleh membuka app atau telah membuangnya, minta
          melalui e-mel. Anda tidak perlu memasangnya semula.
        </P>
        <List
          ordered
          items={[
            <>
              Tulis kepada <Mail address={operator.privacyEmail} /> daripada
              alamat e-mel yang anda gunakan untuk log masuk, supaya kami tahu
              akaun itu milik anda.
            </>,
            "Minta kami memadam akaun Simetry anda. Jangan hantar kata laluan atau kod.",
            <>
              Kami membalas dalam {operator.replyDays} hari bekerja dan
              memberitahu anda apabila selesai.
            </>,
          ]}
        />
      </Section>
      <Section id="removed" title="Apa yang dibuang">
        <List
          items={[
            "Alamat log masuk dan universiti anda, serta pautan ke Google, Apple, Microsoft atau LinkedIn.",
            "Profil, gambar, jawapan dan tetapan anda.",
            "Like, match, sembang dan mesej yang anda hantar.",
            "Rancangan yang anda anjurkan dan permintaan sertai anda.",
            "Rekod pembelian yang dipautkan kepada akaun anda.",
          ]}
        />
      </Section>
      <Section id="kept" title="Apa yang kami simpan">
        <P>
          Demi keselamatan ahli lain, sebahagian rekod kekal selepas akaun
          dipadam:
        </P>
        <List
          items={[
            "Selama dua tahun: cap jari rawak bagi alamat universiti anda, sekatan, kaitan dengan laporan tentang anda, sama ada profil anda disembunyikan, dan log kakitangan tentang akaun anda.",
            "Sehingga 30 hari: salinan nama pertama, universiti, bio dan gambar utama anda, hanya jika masih ada laporan terbuka tentang anda.",
            "Tanpa akaun anda: perkara asas laporan lama, nombor akaun dalaman lama anda, dan ID transaksi Apple jika anda membeli pada iPhone.",
          ]}
        />
        <P>
          <A href="/privacy#retention">Notis privasi</A> mengandungi senarai
          penuh.
        </P>
      </Section>
      <Section id="some" title="Padam sebahagian data sahaja">
        <P>
          Anda boleh membuang gambar, jawapan dan bahagian lain profil anda
          dalam app tanpa memadam akaun. Untuk perkara yang tidak boleh anda
          buang sendiri, tulis kepada <Mail address={operator.privacyEmail} />.
        </P>
      </Section>
    </>
  ),
};
