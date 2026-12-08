import { shopeeUrl } from "./links";

export type ProductVariant = {
  id: string;
  slug: string;
  name: string;
  function: string;
  description: string;
  packaging: string;
  price: string;
  image: string;
  marketplace: string;
  stock?: string;
};

export const productVariants: ProductVariant[] = [
  {
    id: "ekstrak-sereh",
    slug: "tisu-pembersih-sepatu-ekstrak-sereh",
    name: "Shoera Luze — Varian Ekstrak Sereh",
    function:
      "Tisu 50% lebih tebal + ekstrak serai alami, optimal untuk sepatu hitam (kulit, sintetis, karet).",
    description:
      "Dilengkapi dengan bahan tisu pembersih yang 50% lebih tebal dibandingkan tisu standar, sehingga menjamin daya tahan yang lebih baik. Diperkaya dengan ekstrak serai alami, varian ini diformulasikan secara khusus untuk hasil optimal pada sepatu hitam dengan material kulit, kulit sintetis, dan karet.",
    packaging: "",
    price: "Rp10.000",
    image: "/images/ekstrak-sereh.jpeg",
    marketplace: shopeeUrl,
    stock: "In Stock",
  },
  {
    id: "aroma-rosemary",
    slug: "tisu-pembersih-sepatu-aroma-rosemary",
    name: "Shoera Luze — Varian Aroma Rosemary",
    function:
      "Tisu 50% lebih tebal + ekstrak rosemary, untuk sepatu putih (kanvas, kulit, karet, sintetis).",
    description:
      "Menampilkan bahan tisu yang 50% lebih tebal untuk efisiensi pembersih maksimal. Diperkaya dengan ekstrak rosemary, varian ini menawarkan kegunaan serbaguna dan terbukti sangat efektif untuk sepatu putih berbahan kanvas, kulit, karet, maupun kulit sintetis. Solusi praktis yang siap digunakan kapan saja dan di mana saja.",
    packaging: "",
    price: "Rp10.000",
    image: "/images/ekstrak-rosemary.jpeg",
    marketplace: shopeeUrl,
  },
  {
    id: "shoe-wipes-ekstrak-kulit-jeruk",
    slug: "tisu-pembersih-sepatu-ekstrak-kulit-jeruk",
    name: "Shoera Luzé Shoe Wipes: Ekstrak Kulit Jeruk",
    function: "Segar, bersih, dan wangi jeruk alami.",
    description:
      "Tisu basah pembersih sepatu dengan ekstrak kulit jeruk yang membantu mengangkat debu, kotoran, dan noda membandel dari sepatu kamu. Teksturnya tebal dan lembap, jadi sekali usap sudah terasa bersihnya. Aroma jeruk alaminya meninggalkan kesan segar setelah dipakai. Keunggulan: Aroma natural jeruk yang segar; Extra cleansing untuk membersihkan lebih maksimal; Tough on dirt & grime, efektif untuk kotoran membandal; Tekstur tebal dan lembap (thick & moist); Kemasan zip pouch praktis, mudah dibawa ke mana saja. Cara pakai: Buka kemasan, ambil tisu, usap permukaan sepatu hingga bersih, lalu biarkan kering.",
    packaging: "",
    price: "Rp10.000",
    image: "/images/varian-baru.jpeg",
    marketplace: shopeeUrl,
  },
];

export type Benefit = {
  id: string;
  title: string;
  description: string;
};

export const benefits: Benefit[] = [
  {
    id: "praktis",
    title: "Praktis",
    description: "Tanpa air, tanpa sikat. Cukup tisu.",
  },
  {
    id: "cepat",
    title: "Cepat",
    description: "Bersih dalam hitungan detik sampai menit.",
  },
  {
    id: "portable",
    title: "Portable",
    description: "Klein dan ringan, dibawa ke mana saja.",
  },
  {
    id: "hemat-waktu",
    title: "Hemat waktu",
    description: "Tidak perlu menunggu sepatu kering.",
  },
  {
    id: "wangi-segar",
    title: "Wangi segar",
    description: "Rasa fresh setelah dipakai.",
  },
  {
    id: "ramah-kantong",
    title: "Ramah kantong",
    description: "Lebih hemat dari jasa cuci sepatu.",
  },
];

export type Faq = {
  id: string;
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    id: "frekuensi",
    question: "Berapa kali sepatu harus dibersihkan dengan Shoeraluze?",
    answer: "1 pcs shoeraluze bisa digunakan untuk 2-3 pasang sepatu",
  },
  {
    id: "bahan",
    question: "Apakah aman untuk semua bahan sepatu?",
    answer:
      "Khususnya kulit, lak, karet, dan kulit sintesis. untuk Rosemary dan kulit jeruk bisa untuk sepatu berbahan canvas dan sepatu berwarna",
  },
  {
    id: "pakai",
    question: "Bagaimana cara pakai tisu Shoeraluze?",
    answer:
      "Caranya adalah:\n- buka kemasan shoeraluze\n- ambil tisu shoeraluze\n- aplikasikan pada sepatu yang kotor\n- diamkan sebentar tanpa dibilas\n- sepatu siap digunakan",
  },
];

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote: "testimoni customer",
    author: "nama pembeli",
  },
];
