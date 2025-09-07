// Product data
const products = {
  fashion: [
    {
      id: 1,
      name: "Kardigan Premium",
      price: 160000,
      image: "https://i.pinimg.com/736x/bf/14/7b/bf147b0d82e20820daae0f5feeb9fe2a.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 2,
      name: "Kardigan Wanita",
      price: 145000,
      image: "https://i.pinimg.com/736x/86/51/05/86510572dd91e4eadc5b7fdcf20edeb7.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 3,
      name: "Kardigan wanita rajut",
      price: 135000,
      image: "https://i.pinimg.com/736x/69/b9/5b/69b95b0f6244e07b838b66640fdda624.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },

    {
      id: 4,
      name: "Kardigan Wanita",
      price: 120000,
      image: "https://i.pinimg.com/1200x/bf/a3/02/bfa302040ac51ea07bf75e80a19ddbc3.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 5,
      name: "Blazer korean look",
      price: 145000,
      image: "https://i.pinimg.com/1200x/5f/24/b8/5f24b8b31ca6653b108c94b92367c5a5.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 6,
      name: "Oneset gemash",
      price: 135000,
      image: "https://i.pinimg.com/1200x/28/6a/97/286a97cd1d5ac0b890f492067d009c43.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 7,
      name: "kemeja lucuu",
      price: 90000,
      image: "https://i.pinimg.com/1200x/0e/8c/74/0e8c74a0db4a43665f2c6e0e539d3539.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 8,
      name: "Kemeja gen z",
      price: 90000,
      image: "https://i.pinimg.com/1200x/2a/cd/0c/2acd0c4c65797d9ebf585526973f92cb.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 9,
      name: "Kardigan Premium",
      price: 160000,
      image: "https://i.pinimg.com/736x/7c/42/4f/7c424faf3c1774fa44b79a121bb91aed.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 10,
      name: "Kardigan wanita",
      price: 145000,
      image: "https://i.pinimg.com/736x/4d/41/11/4d41114474c7ac73e025f62345b20e0f.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 11,
      name: "Kardigan Premium wanita",
      price: 160000,
      image: "https://i.pinimg.com/736x/24/af/c4/24afc4051c02d280d740b29a8c0e17b6.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 12,
      name: "blazer gemash",
      price: 135000,
      image: "https://i.pinimg.com/736x/74/2a/6f/742a6f1b85e1c8e2ce0121adf0bc903f.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 13,
      name: "Blazer korean",
      price: 135000,
      image: "https://i.pinimg.com/736x/27/ad/51/27ad515f09fb717a3f3f1fd688023fb2.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 14,
      name: "atasan wanita gemash",
      price: 120000,
      image: "https://i.pinimg.com/736x/37/01/04/37010445a443584def576202cd243a09.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 15,
      name: "Atasan Wanita Gemash",
      price: 120000,
      image: "https://i.pinimg.com/736x/2e/3f/aa/2e3faa27c214bb5bced3dbf45d196c66.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 16,
      name: "Atasan Wanita korea",
      price: 120000,
      image: "https://i.pinimg.com/736x/1e/44/1f/1e441fe49d04ef68c5a442ff4ed84021.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 17,
      name: "Atasan Wanita Premium",
      price: 120000,
      image: "https://i.pinimg.com/736x/5c/96/d9/5c96d914b3c484bfda67c3c40d6821d3.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 18,
      name: "Atasan Wanita Rajut",
      price: 120000,
      image: "https://i.pinimg.com/1200x/56/27/40/5627405c28e35281ed0ce42def5400a9.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 19,
      name: "Celana Wanita",
      price: 130000,
      image: "https://i.pinimg.com/736x/45/1f/21/451f21c94b4bef81bc4986319f2c2a4e.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 20,
      name: "Dress Korean Look",
      price: 135000,
      image: "https://i.pinimg.com/736x/ac/29/cd/ac29cd898a90d102600c6a7c82afcb48.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 21,
      name: "Dress kondangan Wanita",
      price: 120000,
      image: "https://i.pinimg.com/1200x/28/e2/a7/28e2a7cf27cf51899bfb8bf8039d29e4.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 22,
      name: "Dress Wanita Premium",
      price: 130000,
      image: "https://i.pinimg.com/736x/ed/ac/5b/edac5b97210b385484963834321c2753.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 23,
      name: "Celana Wanita",
      price: 80000,
      image: "https://i.pinimg.com/736x/fd/67/5a/fd675a414795573aa511b6e855e0c34f.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 24,
      name: "Rok Wanita",
      price: 75000,
      image: "https://i.pinimg.com/1200x/8f/24/75/8f24758110ab14f658f15842898c6757.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 25,
      name: "One Set Wanita Korean Look",
      price: 125000,
      image: "https://i.pinimg.com/1200x/5d/6e/65/5d6e65c4df7c4b86bbe74aeaa4ea3ee3.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 26,
      name: "Kulot Wanita Premium",
      price: 130000,
      image: "https://i.pinimg.com/736x/e8/04/73/e80473de841fd224a53cdb2fe61ede72.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 27,
      name: "Blouse Wanita",
      price: 120000,
      image: "https://i.pinimg.com/1200x/bc/12/76/bc127637e9b31d402d94fb7ac0a1bbe6.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 28,
      name: "Rok pendek wanita",
      price: 110000,
      image: "https://i.pinimg.com/736x/d3/e2/ba/d3e2bac4868e5ce8392366816c56c509.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 29,
      name: "Jaket Wanita",
      price: 125000,
      image: "https://i.pinimg.com/736x/7c/24/e2/7c24e2d74dde6d5cb1e90a4dc60160db.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
    {
      id: 30,
      name: "Sweeter Wanita",
      price: 110000,
      image: "https://i.pinimg.com/1200x/e5/6c/19/e56c19c8f2d51ec86872c4e3096128ff.jpg",
      category: "fashion",
      description:
        "Dress elegant dengan desain modern yang cocok untuk berbagai acara formal. Dibuat dari bahan berkualitas tinggi yang nyaman dipakai seharian. Tersedia dalam berbagai ukuran dan warna yang menarik.",
      features: ["Bahan Premium", "Desain Modern", "Nyaman Dipakai", "Cocok untuk Acara Formal"],
    },
  ],
  kecantikan: [
    {
      id: 31,
      name: "Catokan rambut",
      price: 120000,
      image: "./images/kecantikan/product-kecantikan-1.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 32,
      name: "Satu set G2G",
      price: 280000,
      image: "https://i.pinimg.com/736x/15/41/a6/1541a694680447848e771efcacebf92f.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 33,
      name: "Eyeshadow PinkFlash",
      price: 30000,
      image: "https://i.pinimg.com/1200x/07/09/c3/0709c32dc3657c704f5d4ca8707c8038.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 34,
      name: "Satu set make up Skintific",
      price: 320000,
      image: "https://i.pinimg.com/1200x/f1/e0/19/f1e01972f417ef65bd96da135003413b.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 35,
      name: "Lipcream Implora",
      price: 250000,
      image: "https://i.pinimg.com/1200x/e0/40/0d/e0400da03f29ed330dc2ebf5f627a42d.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 36,
      name: "Liptint Implora",
      price: 25000,
      image: "https://i.pinimg.com/736x/60/0b/a1/600ba169ad3259f53fff79607bc7d00e.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 37,
      name: "eyebrow focallure",
      price: 30000,
      image: "https://i.pinimg.com/736x/ad/f3/55/adf35561a88ad249404ad0e2cc3a2aaa.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 38,
      name: "satu set skincare scarlett",
      price: 300000,
      image: "https://i.pinimg.com/736x/fb/18/35/fb1835e53d25b077df5f4006af01366b.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 39,
      name: "kutek Wanita",
      price: 20000,
      image: "https://i.pinimg.com/736x/d4/5f/c8/d45fc884247369a2777358dba13ab151.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 40,
      name: "body lotion scarlett",
      price: 75000,
      image: "https://i.pinimg.com/1200x/2a/99/52/2a9952c37e2e4b6fd3b94a522823714a.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 41,
      name: "Masker Wajah Wanita",
      price: 30000,
      image: "https://i.pinimg.com/736x/58/cd/44/58cd447774c53374a4a8ebf516713fb1.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 42,
      name: " Serum Wajah",
      price: 30000,
      image: "https://i.pinimg.com/736x/50/37/de/5037de7e6748d6fedf2ad9b004582a60.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 43,
      name: "Vitamin Rambut Elips",
      price: 30000,
      image: "https://i.pinimg.com/736x/b2/dd/30/b2dd302b7cf06b1d788e9d274fde5ce8.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 44,
      name: "Masker Rambut",
      price: 30000,
      image: "https://i.pinimg.com/736x/b1/4e/06/b14e06cfa9a1e5beab2e5376e36fb3f5.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 45,
      name: "Pewarna Rambut Garnier",
      price: 30000,
      image: "https://i.pinimg.com/1200x/9a/6a/35/9a6a351f60da07c5fa21a6cfa5383a4b.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 46,
      name: "Sampo Sunsilk",
      price: 30000,
      image: "https://i.pinimg.com/736x/70/7b/b5/707bb532ef9c308934ccf61cd7cb4d71.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 47,
      name: "Parfum Heaven Skim",
      price: 200000,
      image: "https://heavenscentindonesia.com/wp-content/uploads/2025/02/P50_God-Of-Heaven-1-e1740008819241.png",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 48,
      name: "Retinol G2G",
      price: 45000,
      image: "https://i.pinimg.com/1200x/ac/7a/00/ac7a0019c09457ab063a86deddd724a3.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 49,
      name: "Facial Wash Scarlett",
      price: 40000,
      image: "https://i.pinimg.com/1200x/28/29/f9/2829f9eef7a32bcd445d6efdd2d5383b.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 50,
      name: "Foundation Makeover",
      price: 150000,
      image: "https://i.pinimg.com/1200x/be/bf/da/bebfdae5e6e131b9f67da7ec586401e8.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 51,
      name: "Bedak Makeover",
      price: 160000,
      image: "https://i.pinimg.com/1200x/da/2c/8e/da2c8ec96e81bb625b7d5e49af2124da.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 52,
      name: "Moisturizer glowsophy",
      price: 50000,
      image: "https://i.pinimg.com/736x/a1/c0/30/a1c030d79dc3e766288ebbebe69033a2.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 53,
      name: "Eyeshadow",
      price: 35000,
      image: "https://i.pinimg.com/736x/7a/d0/c4/7ad0c4603e104cf0b504b4cc50480d5f.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 54,
      name: "Eyeliner",
      price: 35000,
      image: "https://i.pinimg.com/736x/db/c1/b0/dbc1b053a727eca87350e0972083688e.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 55,
      name: "Blush On",
      price: 30000,
      image: "https://i.pinimg.com/736x/1a/d4/ae/1ad4ae607255adda72bb46ff65027203.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 56,
      name: "Penjepit Bulumata",
      price: 25000,
      image: "https://i.pinimg.com/736x/66/f6/7d/66f67d05504bbaf89ecb3bc685d00a06.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 57,
      name: "Hairdryer",
      price: 120000,
      image: "https://i.pinimg.com/1200x/47/15/7f/47157fe3143c2c9bde2dcec0cb275284.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 58,
      name: "Shading",
      price: 30000,
      image: "https://i.pinimg.com/736x/65/44/bb/6544bb02c9b9c577ad32c9a3e26ae78f.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 59,
      name: "Lipbalm",
      price: 25000,
      image: "https://i.pinimg.com/736x/5e/f7/68/5ef7685efc35812ae43db0b5d13e091f.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
    {
      id: 60,
      name: "Masker Bibir",
      price: 30000,
      image: "https://i.pinimg.com/736x/2f/55/6f/2f556fb167597f88d76fd0e875b554f8.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },

    {
      id: 61,
      name: "Body Serum",
      price: 90000,
      image: "https://i.pinimg.com/736x/47/af/29/47af290539d17cac1b16b2a52b53beb9.jpg",
      category: "kecantikan",
      description:
        "Lipstik matte dengan formula tahan lama dan warna yang intens. Tidak membuat bibir kering dan mudah diaplikasikan. Tersedia dalam berbagai pilihan warna yang trendy.",
      features: ["Formula Tahan Lama", "Warna Intens", "Tidak Kering", "Mudah Diaplikasikan"],
    },
  ],
};

let cart = [];
let currentCategory = "all";

// Initialize page
document.addEventListener("DOMContentLoaded", function () {
  showPopularProducts();
});

function showHome() {
  document.getElementById("homeSection").classList.remove("hidden");
  document.getElementById("categorySection").classList.add("hidden");
  document.getElementById("cartSection").classList.add("hidden");
  document.getElementById("aboutSection").classList.add("hidden");
}

function showCategory() {
  document.getElementById("homeSection").classList.add("hidden");
  document.getElementById("categorySection").classList.remove("hidden");
  document.getElementById("cartSection").classList.add("hidden");
  document.getElementById("aboutSection").classList.add("hidden");
  filterProducts("fashion");
}

function showAboutUs() {
  document.getElementById("homeSection").classList.add("hidden");
  document.getElementById("categorySection").classList.add("hidden");
  document.getElementById("cartSection").classList.add("hidden");
  document.getElementById("aboutSection").classList.remove("hidden");
}

function showCart() {
  document.getElementById("homeSection").classList.add("hidden");
  document.getElementById("categorySection").classList.add("hidden");
  document.getElementById("cartSection").classList.remove("hidden");
  document.getElementById("aboutSection").classList.add("hidden");
  updateCartDisplay();
}

function showPopularProducts() {
  const popularItems = [products.fashion[0], products.kecantikan[0], products.fashion[1], products.kecantikan[1]];

  const container = document.getElementById("popularProducts");
  container.innerHTML = popularItems.map((product) => createProductCard(product)).join("");
}

function filterProducts(category) {
  currentCategory = category;
  const container = document.getElementById("categoryProducts");
  const productList = products[category];

  // Update button styles
  document.getElementById("fashionBtn").className =
    category === "fashion"
      ? "bg-purple-600 text-white px-8 py-3 rounded-full font-semibold"
      : "bg-gray-200 text-gray-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-300 transition duration-300";

  document.getElementById("beautyBtn").className =
    category === "kecantikan"
      ? "bg-pink-500 text-white px-8 py-3 rounded-full font-semibold"
      : "bg-gray-200 text-gray-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-300 transition duration-300";

  container.innerHTML = productList.map((product) => createProductCard(product)).join("");
}

function createProductCard(product) {
  return `
                <div class="product-card bg-white rounded-lg shadow-md overflow-hidden" onclick="showProductDetail(${
                  product.id
                })">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
                    <div class="p-4">
                        <h4 class="font-semibold text-lg mb-2">${product.name}</h4>
                        <p class="text-purple-600 font-bold text-xl mb-4">Rp ${product.price.toLocaleString(
                          "id-ID"
                        )}</p>
                        <button onclick="event.stopPropagation(); addToCart(${
                          product.id
                        })" class="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition duration-300">
                            <i class="fas fa-cart-plus mr-2"></i>Tambah ke Keranjang
                        </button>
                    </div>
                </div>
            `;
}

function addToCart(productId) {
  const allProducts = [...products.fashion, ...products.kecantikan];
  const product = allProducts.find((p) => p.id === productId);

  if (product) {
    const existingItem = cart.find((item) => item.id === productId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    updateCartCount();
    showNotification(`${product.name} berhasil ditambahkan ke keranjang!`);
  }
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = totalItems;
}

function updateQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartCount();
      updateCartDisplay();
    }
  }
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCartCount();
  updateCartDisplay();
}

function checkout() {
  if (cart.length === 0) return;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  alert(
    `🎉 Selamat! Anda telah berhasil membeli ${itemCount} produk dengan total Rp ${total.toLocaleString(
      "id-ID"
    )}. Terima kasih telah berbelanja di Nalurishop!`
  );

  // Clear cart after successful purchase
  cart = [];
  updateCartCount();
  updateCartDisplay();
}

function showNotification(message) {
  const notification = document.createElement("div");
  notification.className =
    "fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300";
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.classList.remove("translate-x-full");
  }, 100);

  setTimeout(() => {
    notification.classList.add("translate-x-full");
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

function showProductDetail(productId) {
  const allProducts = [...products.fashion, ...products.kecantikan];
  const product = allProducts.find((p) => p.id === productId);

  if (product) {
    document.getElementById("modalTitle").textContent = "Detail Produk";
    document.getElementById("modalProductName").textContent = product.name;
    document.getElementById("modalPrice").textContent = `Rp ${product.price.toLocaleString("id-ID")}`;
    document.getElementById("modalImage").src = product.image;
    document.getElementById("modalImage").alt = product.name;
    document.getElementById("modalDescription").textContent = product.description;

    const featuresList = document.getElementById("modalFeatures");
    featuresList.innerHTML = product.features.map((feature) => `<li>${feature}</li>`).join("");

    document.getElementById("modalAddToCart").onclick = function () {
      addToCart(productId);
      closeModal();
    };

    document.getElementById("productModal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
}

function closeModal() {
  document.getElementById("productModal").classList.add("hidden");
  document.body.style.overflow = "auto";
}

// Close modal when clicking outside
document.getElementById("productModal").addEventListener("click", function (e) {
  if (e.target === this) {
    closeModal();
  }
});

// CART - PAYMENT - CHECKOUT
let selectedPaymentMethod = "";
let selectedEwalletProvider = "";
let selectedBankProvider = "";

function selectPayment(method) {
  selectedPaymentMethod = method;

  // Reset sub-selections when changing payment method
  selectedEwalletProvider = "";
  selectedBankProvider = "";

  // Update radio button
  document.getElementById(method).checked = true;

  // Show payment details
  const paymentDetails = document.getElementById("paymentDetails");
  const allDetails = document.querySelectorAll(".payment-detail");

  // Hide all details first
  allDetails.forEach((detail) => detail.classList.add("hidden"));

  // Show selected payment detail
  document.getElementById(method + "Details").classList.remove("hidden");
  paymentDetails.classList.remove("hidden");

  // Hide selection confirmations
  document.getElementById("selectedEwallet")?.classList.add("hidden");
  document.getElementById("selectedBank")?.classList.add("hidden");

  // Reset button styling for sub-options
  document.querySelectorAll(".ewallet-option").forEach((btn) => {
    btn.classList.remove("border-green-500", "bg-green-50");
    btn.classList.add("border-gray-200");
  });
  document.querySelectorAll(".bank-option").forEach((btn) => {
    btn.classList.remove("border-purple-500", "bg-purple-50");
    btn.classList.add("border-gray-200");
  });

  // Update button text based on payment method
  updateCheckoutButton();
}

function selectEwallet(provider) {
  selectedEwalletProvider = provider;

  // Remove previous selection styling
  document.querySelectorAll(".ewallet-option").forEach((btn) => {
    btn.classList.remove("border-green-500", "bg-green-50");
    btn.classList.add("border-gray-200");
  });

  // Add selection styling to chosen option
  const selectedBtn = document.querySelector(`[data-ewallet="${provider}"]`);
  selectedBtn.classList.remove("border-gray-200");
  selectedBtn.classList.add("border-green-500", "bg-green-50");

  // Show confirmation
  const ewalletNames = {
    gopay: "GoPay",
    ovo: "OVO",
    dana: "DANA",
    shopeepay: "ShopeePay",
  };

  document.getElementById("ewalletName").textContent = ewalletNames[provider];
  document.getElementById("selectedEwallet").classList.remove("hidden");

  updateCheckoutButton();
}

function selectBank(bank) {
  selectedBankProvider = bank;

  // Remove previous selection styling
  document.querySelectorAll(".bank-option").forEach((btn) => {
    btn.classList.remove("border-purple-500", "bg-purple-50");
    btn.classList.add("border-gray-200");
  });

  // Add selection styling to chosen option
  const selectedBtn = document.querySelector(`[data-bank="${bank}"]`);
  selectedBtn.classList.remove("border-gray-200");
  selectedBtn.classList.add("border-purple-500", "bg-purple-50");

  // Show confirmation with bank details
  const bankDetails = {
    bca: { name: "Bank Central Asia (BCA)", account: "1234567890" },
    bni: { name: "Bank Negara Indonesia (BNI)", account: "0987654321" },
    bri: { name: "Bank Rakyat Indonesia (BRI)", account: "1122334455" },
    mandiri: { name: "Bank Mandiri", account: "5566778899" },
  };

  document.getElementById("bankName").textContent = bankDetails[bank].name;
  document.getElementById("bankAccount").textContent = bankDetails[bank].account;
  document.getElementById("selectedBank").classList.remove("hidden");

  updateCheckoutButton();
}

function updateCheckoutButton() {
  const checkoutBtn = document.getElementById("checkoutBtn");
  let buttonText = "";
  let canProceed = false;

  if (selectedPaymentMethod && cart.length > 0) {
    switch (selectedPaymentMethod) {
      case "card":
        buttonText = "Bayar dengan Kartu";
        canProceed = true;
        break;
      case "ewallet":
        if (selectedEwalletProvider) {
          const ewalletNames = {
            gopay: "GoPay",
            ovo: "OVO",
            dana: "DANA",
            shopeepay: "ShopeePay",
          };
          buttonText = `Bayar dengan ${ewalletNames[selectedEwalletProvider]}`;
          canProceed = true;
        } else {
          buttonText = "Pilih E-Wallet";
          canProceed = false;
        }
        break;
      case "transfer":
        if (selectedBankProvider) {
          const bankNames = {
            bca: "BCA",
            bni: "BNI",
            bri: "BRI",
            mandiri: "Mandiri",
          };
          buttonText = `Transfer ke ${bankNames[selectedBankProvider]}`;
          canProceed = true;
        } else {
          buttonText = "Pilih Bank";
          canProceed = false;
        }
        break;
      case "cod":
        buttonText = "Pesan dengan COD";
        canProceed = true;
        break;
    }

    checkoutBtn.innerHTML = `<i class="fas fa-credit-card mr-2"></i>${buttonText}`;
    checkoutBtn.disabled = !canProceed;
  } else {
    checkoutBtn.innerHTML = '<i class="fas fa-shopping-cart mr-2"></i>Pilih Metode Pembayaran';
    checkoutBtn.disabled = true;
  }
}

function proceedToCheckout() {
  if (cart.length === 0) return;

  if (!selectedPaymentMethod) {
    alert("Silakan pilih metode pembayaran terlebih dahulu!");
    return;
  }

  // Additional validation for sub-selections
  if (selectedPaymentMethod === "ewallet" && !selectedEwalletProvider) {
    alert("Silakan pilih e-wallet yang akan digunakan!");
    return;
  }

  if (selectedPaymentMethod === "transfer" && !selectedBankProvider) {
    alert("Silakan pilih bank yang akan digunakan!");
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = cart.length > 0 ? 15000 : 0;
  const tax = Math.round(subtotal * 0.11);
  const total = subtotal + shipping + tax;
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Get detailed payment method info
  let paymentInfo = "";
  switch (selectedPaymentMethod) {
    case "card":
      paymentInfo = "Kartu Kredit/Debit";
      break;
    case "ewallet":
      const ewalletNames = {
        gopay: "GoPay",
        ovo: "OVO",
        dana: "DANA",
        shopeepay: "ShopeePay",
      };
      paymentInfo = `E-Wallet (${ewalletNames[selectedEwalletProvider]})`;
      break;
    case "transfer":
      const bankDetails = {
        bca: "Bank Central Asia (BCA) - 1234567890",
        bni: "Bank Negara Indonesia (BNI) - 0987654321",
        bri: "Bank Rakyat Indonesia (BRI) - 1122334455",
        mandiri: "Bank Mandiri - 5566778899",
      };
      paymentInfo = `Transfer Bank (${bankDetails[selectedBankProvider]})`;
      break;
    case "cod":
      paymentInfo = "Bayar di Tempat (COD)";
      break;
  }

  // Simulate payment processing
  const loadingMessages = [
    "Memproses pembayaran...",
    "Menghubungkan ke gateway pembayaran...",
    "Memverifikasi transaksi...",
    "Menyelesaikan pesanan...",
  ];

  let messageIndex = 0;
  const loadingInterval = setInterval(() => {
    if (messageIndex < loadingMessages.length) {
      console.log(loadingMessages[messageIndex]);
      messageIndex++;
    } else {
      clearInterval(loadingInterval);

      // Success message with detailed info
      let successMessage = `🎉 Pembayaran Berhasil!\n\n`;
      successMessage += `Metode Pembayaran: ${paymentInfo}\n`;
      successMessage += `Jumlah Item: ${itemCount} produk\n`;
      successMessage += `Subtotal: Rp ${subtotal.toLocaleString("id-ID")}\n`;
      successMessage += `Ongkos Kirim: Rp ${shipping.toLocaleString("id-ID")}\n`;
      successMessage += `Pajak (11%): Rp ${tax.toLocaleString("id-ID")}\n`;
      successMessage += `Total Pembayaran: Rp ${total.toLocaleString("id-ID")}\n\n`;

      if (selectedPaymentMethod === "transfer") {
        successMessage += `Silakan transfer ke rekening yang telah dipilih.\n`;
      } else if (selectedPaymentMethod === "cod") {
        successMessage += `Siapkan uang pas sebesar Rp ${total.toLocaleString("id-ID")} saat barang sampai.\n`;
      }

      successMessage += `Pesanan Anda sedang diproses. Terima kasih telah berbelanja di NaluriShop!`;

      alert(successMessage);

      // Clear cart and reset
      cart = [];
      selectedPaymentMethod = "";
      selectedEwalletProvider = "";
      selectedBankProvider = "";
      updateCartCount();
      updateCartDisplay();

      // Hide payment section
      document.getElementById("paymentSection").style.display = "none";
    }
  }, 100);
}

// Enhanced updateCartDisplay function
function updateCartDisplay() {
  const container = document.getElementById("cartItems");
  const subtotalElement = document.getElementById("subtotal");
  const shippingElement = document.getElementById("shippingCost");
  const taxElement = document.getElementById("taxAmount");
  const totalElement = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const paymentSection = document.getElementById("paymentSection");

  if (cart.length === 0) {
    container.innerHTML = '<p class="text-center text-gray-500">Keranjang Anda kosong</p>';
    subtotalElement.textContent = "Rp 0";
    shippingElement.textContent = "Rp 0";
    taxElement.textContent = "Rp 0";
    totalElement.textContent = "Rp 0";
    checkoutBtn.disabled = true;
    checkoutBtn.innerHTML = '<i class="fas fa-shopping-cart mr-2"></i>Keranjang Kosong';
    paymentSection.style.display = "none";
    selectedPaymentMethod = "";
    selectedEwalletProvider = "";
    selectedBankProvider = "";
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 15000; // Fixed shipping cost
  const tax = Math.round(subtotal * 0.11); // 11% tax
  const total = subtotal + shipping + tax;

  // Update cart items display
  container.innerHTML = cart
    .map(
      (item) => `
        <div class="bg-white p-4 rounded-lg shadow-md flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded">
            <div>
              <h5 class="font-semibold">${item.name}</h5>
              <p class="text-purple-600">Rp ${item.price.toLocaleString("id-ID")}</p>
            </div>
          </div>
          <div class="flex items-center space-x-2">
            <button onclick="updateQuantity(${
              item.id
            }, -1)" class="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300">-</button>
            <span class="px-3 font-medium">${item.quantity}</span>
            <button onclick="updateQuantity(${
              item.id
            }, 1)" class="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300">+</button>
            <button onclick="removeFromCart(${item.id})" class="text-red-500 ml-4 hover:text-red-700">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      `
    )
    .join("");

  // Update totals
  subtotalElement.textContent = `Rp ${subtotal.toLocaleString("id-ID")}`;
  shippingElement.textContent = `Rp ${shipping.toLocaleString("id-ID")}`;
  taxElement.textContent = `Rp ${tax.toLocaleString("id-ID")}`;
  totalElement.textContent = `Rp ${total.toLocaleString("id-ID")}`;

  // Show payment section and update button
  paymentSection.style.display = "block";

  updateCheckoutButton();
}
