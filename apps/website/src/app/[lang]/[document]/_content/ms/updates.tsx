import { A, card, List, P, Section } from "../../_components/blocks";
import type { DocumentPage } from "../types";

// Only things that are done. No release date or version until there is one.
const updates = [
  {
    id: "information-pages",
    when: "Disember 2026",
    tag: "Laman web",
    title: "Halaman privasi, keselamatan dan bantuan yang lebih jelas",
    body: (
      <P>
        <A href="/privacy">Notis privasi</A>,{" "}
        <A href="/community">garis panduan komuniti</A> dan{" "}
        <A href="/support">Bantuan</A> kini menerangkan apa yang app ini buat,
        termasuk apa yang ahli lain boleh lihat, apa yang berlaku apabila anda
        memadam akaun dan di mana mendapatkan bantuan di setiap negara.
      </P>
    ),
  },
  {
    id: "campuses",
    when: "Disember 2026",
    tag: "Kampus",
    title: "Empat negara, 36 universiti dalam senarai pertama",
    body: (
      <P>
        Simetry sedang disediakan untuk pelajar di Indonesia, Singapura,
        Malaysia dan Australia, dengan 36 universiti disenarai pendek.{" "}
        <A href="/#campuses">Lihat senarainya.</A> Universiti dalam senarai
        belum dibuka untuk pendaftaran.
      </P>
    ),
  },
  {
    id: "in-the-app",
    when: "Disember 2026",
    tag: "Sedang dibina",
    title: "Kandungan app yang sedang kami bina",
    body: (
      <List
        items={[
          "Pengesahan e-mel universiti, dan semakan umur 18+ yang tidak menyimpan tarikh lahir anda.",
          "Date: profil dengan gambar dan prompt, like, langkau dan match merentas universiti.",
          "Sembang dengan mesej, gambar dan video pendek.",
          "Rancangan Friends, dengan sembang kumpulan selepas rancangan dikunci.",
          "Lapor, sekat dan nyahsekat, serta pemadaman akaun di dalam app.",
          "Keahlian Plus dan Prime, yang belum boleh dibeli sehingga pelancaran.",
        ]}
      />
    ),
  },
];

export const changelog: DocumentPage = {
  title: "Berita terkini",
  description: "Perkara yang berubah sementara Simetry bersedia untuk dibuka.",
  lead: "Perkara yang berubah sementara Simetry bersedia untuk dibuka.",
  status:
    "Simetry belum dilancarkan. Pendaftaran dan muat turun app belum dibuka, dan tarikh pelancaran belum ada.",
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
