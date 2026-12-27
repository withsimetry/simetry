import { A, card, List, P, Section } from "../../_components/blocks";
import type { DocumentPage } from "../types";

// Only things that are done. No release date or version until there is one.
const updates = [
  {
    id: "information-pages",
    when: "Desember 2026",
    tag: "Situs web",
    title: "Halaman privasi, keamanan, dan bantuan yang lebih jelas",
    body: (
      <P>
        <A href="/privacy">Pemberitahuan privasi</A>,{" "}
        <A href="/community">pedoman komunitas</A>, dan{" "}
        <A href="/support">Bantuan</A> kini menjelaskan apa yang dilakukan app,
        termasuk apa yang bisa dilihat anggota lain, apa yang terjadi saat kamu
        menghapus akun, dan ke mana mencari bantuan di tiap negara.
      </P>
    ),
  },
  {
    id: "campuses",
    when: "Desember 2026",
    tag: "Kampus",
    title: "Empat negara, 36 kampus di daftar pertama",
    body: (
      <P>
        Simetry sedang disiapkan untuk mahasiswa di Indonesia, Singapura,
        Malaysia, dan Australia, dengan 36 kampus terpilih.{" "}
        <A href="/#campuses">Lihat daftarnya.</A> Kampus yang ada di daftar
        belum bisa dipakai untuk mendaftar.
      </P>
    ),
  },
  {
    id: "in-the-app",
    when: "Desember 2026",
    tag: "Sedang dibuat",
    title: "Isi aplikasi yang sedang kami buat",
    body: (
      <List
        items={[
          "Verifikasi email kampus, dan cek usia 18+ yang tidak menyimpan tanggal lahirmu.",
          "Date: profil dengan foto dan prompt, like, lewati, dan match lintas kampus.",
          "Chat dengan pesan, foto, dan video pendek.",
          "Rencana Friends, dengan grup chat setelah rencana dikunci.",
          "Lapor, blokir dan buka blokir, serta hapus akun dari dalam app.",
          "Keanggotaan Plus dan Prime, yang belum bisa dibeli sampai peluncuran.",
        ]}
      />
    ),
  },
];

export const changelog: DocumentPage = {
  title: "Kabar terbaru",
  description: "Apa saja yang berubah selagi Simetry bersiap dibuka.",
  lead: "Apa saja yang berubah selagi Simetry bersiap dibuka.",
  status:
    "Simetry belum diluncurkan. Pendaftaran dan unduhan app belum dibuka, dan belum ada tanggal rilis.",
  contents: [["y2026", "2026"]],
  body: (
    <Section id="y2026" title="2026">
      <ol className="m-0 grid list-none gap-4 p-0">
        {updates.map(({ id, when, tag, title, body }) => (
          <li key={id} id={id} className={`${card} grid gap-3 p-6`}>
            <p className="text-sm text-foreground-muted">
              {when} · {tag}
            </p>
            <h3 className="m-0 text-[19px] leading-snug text-foreground">
              {title}
            </h3>
            {body}
          </li>
        ))}
      </ol>
    </Section>
  ),
};
