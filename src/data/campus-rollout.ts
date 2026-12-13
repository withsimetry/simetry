type University = {
  name: string;
  logo: string;
  /** Logo image's width / height, so the logo wall can give every mark a
   * consistent height without stretching or squashing it. */
  ratio: number;
};

type CampusCountry = {
  code: string;
  name: string;
  universities: University[];
};

export const campusRollout: CampusCountry[] = [
  {
    code: "ID",
    name: "Indonesia",
    universities: [
      { name: "Universitas Indonesia", logo: "ui", ratio: 215 / 240 },
      { name: "Universitas Gadjah Mada", logo: "ugm", ratio: 500 / 524 },
      { name: "Institut Teknologi Bandung", logo: "itb", ratio: 1 },
      { name: "Universitas Bina Nusantara", logo: "binus", ratio: 500 / 299 },
    ],
  },
  {
    code: "BN",
    name: "Brunei",
    universities: [
      {
        name: "Universiti Brunei Darussalam",
        logo: "ubd",
        ratio: 381 / 90,
      },
    ],
  },
  {
    code: "MY",
    name: "Malaysia",
    universities: [
      { name: "Universiti Malaya", logo: "um", ratio: 180 / 56 },
      { name: "Universiti Putra Malaysia", logo: "upm", ratio: 500 / 559 },
    ],
  },
  {
    code: "PH",
    name: "Philippines",
    universities: [
      { name: "University of the Philippines", logo: "up", ratio: 212 / 211 },
    ],
  },
  {
    code: "SG",
    name: "Singapore",
    universities: [
      {
        name: "National University of Singapore",
        logo: "nus",
        ratio: 500 / 639,
      },
      {
        name: "Nanyang Technological University",
        logo: "ntu",
        ratio: 500 / 644,
      },
    ],
  },
  {
    code: "TH",
    name: "Thailand",
    universities: [
      { name: "Chulalongkorn University", logo: "chula", ratio: 158 / 240 },
      { name: "Mahidol University", logo: "mahidol", ratio: 1 },
    ],
  },
  {
    code: "VN",
    name: "Vietnam",
    universities: [
      {
        name: "University of Economics Ho Chi Minh City",
        logo: "ueh",
        ratio: 145 / 85,
      },
      { name: "Duy Tan University", logo: "dtu", ratio: 500 / 444 },
    ],
  },
];
