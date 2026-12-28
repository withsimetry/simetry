import { A, List, Mail, P, Section } from "../../_components/blocks";
import { lastUpdated, operator } from "../operator";
import type { DocumentPage } from "../types";

export const deleteAccount: DocumentPage = {
  title: "Hapus akunmu",
  description:
    "Cara menghapus akun dan data Simetry, lewat app atau email, serta apa yang dihapus dan disimpan.",
  lead: "Cara menghapus akunmu di app Simetry: Uni Dating & Friends, dengan atau tanpa app.",
  status: (
    <>
      Terakhir diperbarui {lastUpdated.id}. Akun yang sudah dihapus tidak bisa
      dikembalikan. Halaman ini terjemahan dari{" "}
      <A href="/en/delete-account">versi bahasa Inggris</A>.
    </>
  ),
  contents: [
    ["membership", "Batalkan keanggotaanmu dulu"],
    ["in-app", "Hapus lewat app"],
    ["by-email", "Hapus tanpa app"],
    ["removed", "Yang dihapus"],
    ["kept", "Yang kami simpan"],
    ["some", "Hapus sebagian data saja"],
  ],
  body: (
    <>
      <Section id="membership" title="Batalkan keanggotaanmu dulu">
        <P>
          Menghapus akun atau app tidak membatalkan Plus atau Prime. Kalau kamu
          punya keanggotaan, batalkan di tempat kamu membelinya: di{" "}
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
      <Section id="in-app" title="Hapus lewat app">
        <List
          ordered
          items={[
            "Buka Simetry, lalu masuk ke Profil dan Pengaturan.",
            "Ketuk Hapus akun.",
            "Baca apa yang dihapus, lalu konfirmasi.",
          ]}
        />
      </Section>
      <Section id="by-email" title="Hapus tanpa app">
        <P>
          Kalau kamu tidak bisa membuka app atau sudah menghapusnya, minta lewat
          email. Kamu tidak perlu memasangnya lagi.
        </P>
        <List
          ordered
          items={[
            <>
              Tulis ke <Mail address={operator.privacyEmail} /> dari alamat
              email yang kamu pakai untuk masuk, supaya kami tahu akun itu
              milikmu.
            </>,
            "Minta kami menghapus akun Simetry-mu. Jangan kirim kata sandi atau kode.",
            <>
              Kami membalas dalam {operator.replyDays} hari kerja dan memberi
              tahumu setelah selesai.
            </>,
          ]}
        />
      </Section>
      <Section id="removed" title="Yang dihapus">
        <List
          items={[
            "Alamat masuk dan kampusmu, serta tautan ke Google, Apple, Microsoft, atau LinkedIn.",
            "Profil, foto, jawaban, dan pengaturanmu.",
            "Like, match, chat, dan pesan yang kamu kirim.",
            "Rencana yang kamu adakan dan permintaan gabungmu.",
            "Catatan pembelian yang terhubung ke akunmu.",
          ]}
        />
      </Section>
      <Section id="kept" title="Yang kami simpan">
        <P>
          Demi keamanan anggota lain, sebagian catatan tetap ada setelah akun
          dihapus:
        </P>
        <List
          items={[
            "Selama dua tahun: sidik acak dari alamat kampusmu, blokir, hubungan ke laporan tentangmu, apakah profilmu disembunyikan, dan catatan staf tentang akunmu.",
            "Paling lama 30 hari: salinan nama depan, kampus, bio, dan foto utamamu, hanya kalau masih ada laporan terbuka tentangmu.",
            "Tanpa akunmu: isi pokok laporan lama, nomor akun internal lamamu, dan ID transaksi Apple kalau kamu membeli di iPhone.",
          ]}
        />
        <P>
          <A href="/privacy#retention">Pemberitahuan privasi</A> memuat daftar
          lengkapnya.
        </P>
      </Section>
      <Section id="some" title="Hapus sebagian data saja">
        <P>
          Kamu bisa menghapus foto, jawaban, dan bagian lain dari profilmu di
          app tanpa menghapus akun. Untuk hal yang tidak bisa kamu hapus
          sendiri, tulis ke <Mail address={operator.privacyEmail} />.
        </P>
      </Section>
    </>
  ),
};
