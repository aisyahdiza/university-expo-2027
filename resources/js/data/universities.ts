// resources/js/data/universities.ts
export type UniversityType =
    | 'PTN'
    | 'PTS'
    | 'Kedinasan'
    | 'PTKIN'
    | 'Politeknik'
    | 'PTLN';

export type University = {
    name: string;
    location: string;
    type: UniversityType;
    image: string;
    logo: string;
};

const RAW = [
    {
        name: 'Institut Teknologi Bandung',
        location: 'Bandung, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNqhLU0DjAGOSTT9sJ8-uDUFPMXPLfz_q5xuJPlV6hIXqwowKEVIVrrbiD&s=10',
        logo: 'https://upload.wikimedia.org/wikipedia/id/9/95/Logo_Institut_Teknologi_Bandung.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Institut Pertanian Bogor',
        location: 'Bogor, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYX5ZiZXNQRZBf66kn3Z-ORyE2EoyLNGKteAeQN3zgfw&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJDQwpqjLq77zyPu0n_FhXtRqqU4wQ6TAtTjtGRSMyxw&s=10',
    },
    {
        name: 'Institut Teknologi Sepuluh Nopember',
        location: 'Surabaya, Indonesia',
        image: 'https://www.its.ac.id/sp/wp-content/uploads/sites/49/2018/10/Gambar2111.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvvZ_iZO4GUVtCYdVNzSsn3IAeZAhbZ78Z--_i1yaAzA&s=10',
    },
    {
        name: 'Universitas Gadjah Mada',
        location: 'Yogyakarta, Indonesia',
        image: 'https://ugm.ac.id/wp-content/uploads/2026/11/ICON-UGM-33.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2vGkjIX42a8jlfiEwHWEbFrUWtJYAbQKYfRVm5_7fBA&s=10',
    },
    {
        name: 'Universitas Negeri Jember',
        location: 'Jember, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaMnWP9BfkNEERrQZC7KjsxFE1UuisbWoVGLmWE48574QK2gjl4wvlYfuK&s=10',
        logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Logo_unej.png/250px-Logo_unej.png?utm_source=id.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
    },
    {
        name: 'Universitas Negeri Yogyakarta',
        location: 'Yogyakarta, Indonesia',
        image: 'https://www.uny.ac.id/sites/default/files/styles/large/public/2026-10/Kembara%20new.jpeg?itok=IrQbuuE8',
        logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Emblem_of_Yogyakarta_State_University.svg/1280px-Emblem_of_Yogyakarta_State_University.svg.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
    },
    {
        name: 'Universitas Padjadjaran',
        location: 'Sumedang, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4LUf02qIRiEvMFlpZD1BQXjXJO0Dm5kIsmtBdM9wYhSJMpyPTAU_7OAo&s=10',
        logo: 'https://thumb.wikimedia.org/wikipedia/id/thumb/8/80/Lambang_Universitas_Padjadjaran.svg/1280px-Lambang_Universitas_Padjadjaran.svg.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
    },
    {
        name: 'UPN Veteran Jakarta',
        location: 'Depok, Indonesia',
        image: 'https://masuk-ptn.com/images/product/b84e7c42cc314b1da2f72b742a2376a864cd2878.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdYoonTkukha9Fv9d0z_HsqVEwTLMG_7avXmZjgqy5rQ&s=10',
    },
    {
        name: 'Universitas Sebelas Maret',
        location: 'Surakarta, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWS7wLCXpPkurUHcqpxIGo8FGi4M_AmUm5D5hnDX3T_lDH59nrD2BBczo&s=10',
        logo: 'https://uns.ac.id/id/wp-content/uploads/2023/06/cropped-cropped-logo-uns-biru-1.webp',
    },
    {
        name: 'Universitas Negeri Jakarta',
        location: 'Jakarta, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXIoo4aTCIAWab_VFR7bVls2ngClsxhae74WBEkGvLOYuRAyat3ZR0Fw&s=10',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Lambang_baru_UNJ.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'ISI Surakarta',
        location: 'Surakarta, Indonesia',
        image: 'https://isi-ska.ac.id/wp-content/uploads/2021/02/11-edit.jpg',
        logo: 'https://upload.wikimedia.org/wikipedia/id/f/f5/Isi-ver.01.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'ISI Yogyakarta',
        location: 'Yogyakarta, Indonesia',
        image: 'https://cdn-web.ruangguru.com/file-uploader/014494a2-b2d3-4002-952d-194570296286.jpg',
        logo: 'https://www.isi.ac.id/wp-content/uploads/2025/10/circle-Logogram-Logotype-ISI-1.png',
    },
    {
        name: 'ITERA',
        location: 'Lampung Selatan, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_xszHt1O8Xc7wcJyeGJsxKF60RtzvsNvKpfV4mS-4MftkJUu7r5jFJvg&s=10',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Logo_ITERA.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Universitas Indonesia',
        location: 'Depok, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSytPlsNq7ETQSFCZAaAL9_AJFfLDYYidZ9g3Kyp3yd9tRIuhesxKb6h8M&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOn_b962njG6Il3bF5xdORkisSJBuZ7r8b40mRt3uY0Q&s=10',
    },
    {
        name: 'Universitas Diponegoro',
        location: 'Semarang, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV0rD9OuL5TR3LAJrqe1D1eL7CAr9n_lv9VgcimqP1gQewDIa9FxAapqbV&s=10',
        logo: 'https://upload.wikimedia.org/wikipedia/id/9/9b/UNDIPOfficial.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Universitas Lampung',
        location: 'Bandar Lampung, Indonesia',
        image: 'https://www.unila.ac.id/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-25-at-14.13.00-1-1024x682.jpeg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ48GOX2siLVbxTkp8_DFOivYY4FqTFG1uHKafPpnecrg&s=10',
    },
    {
        name: 'Universitas Airlangga',
        location: 'Surabaya, Indonesia',
        image: 'https://unair.ac.id/wp-content/uploads/2025/03/sistem-informasi-unair.webp',
        logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Logo-Branding-UNAIR-biru.png/250px-Logo-Branding-UNAIR-biru.png?utm_source=id.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
    },
    {
        name: 'Universitas Andalas',
        location: 'Padang, Indonesia',
        image: 'https://www.unand.ac.id/images/berita/2025/rektoratunand.jpg',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Logo_Unand_PTNBH.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Universitas Brawijaya',
        location: 'Malang, Indonesia',
        image: 'https://greencampus.ub.ac.id/wp-content/uploads/2026/01/CANGGEH-1-1-scaled-1400x700.png',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhjtvsUtbrmfP3ZM8M0Fdnu79ttWpU3liePzJrTtnHWA&s=10',
    },
    {
        name: 'Universitas Negeri Malang',
        location: 'Malang, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSnT4MCPWBbB_OdkQchQks4CB0TPMZQPoTX87i6_8sRMyeoHoVMJVRHDI&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_ZYE1DgEj-SwNZWiWBpzeXHvoEK93kiZSr6MTi8HgOQ&s=10',
    },
    {
        name: 'Universitas Sriwijaya',
        location: 'Palembang, Indonesia',
        image: 'https://unsri.ac.id/images/visi/11bd4070-b0f1-42cb-a7ff-9180a25cf0a4.jpeg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQalUMKVvE7nprvqL4b7xNAgIEp6ZewoLKM_ACjDXjdZg&s=10',
    },
    {
        name: 'Universitas Negeri Semarang',
        location: 'Semarang, Indonesia',
        image: 'https://unnes.ac.id/wp-content/uploads/2023/04/WhatsApp-Image-2023-04-11-at-11.31.58-1.jpeg',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Logo_of_Universitas_Negeri_Semarang.jpg?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Universitas Negeri Padang',
        location: 'Padang, Indonesia',
        image: 'https://s3.ap-southeast-1.amazonaws.com/maukuliah/gallery/001032/Gedung%201%20UNP-thumbnail.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeXv2ybIEuX6NVuFdOD3RzWsTgnVc8pFbzK05P_voLDw&s=10',
    },
    {
        name: 'Universitas Riau',
        location: 'Pekanbaru, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY_4T0kn--BvjLO41p3qfU8qxcZC5zArt985yKgy12jEOdl_VR33Z0JED1&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfOsiYXE6Q4I6i7Y4So1zUyT6UIpCLW7r3_BHv_RWtEg&s=10',
    },
    {
        name: 'Universitas Siliwangi',
        location: 'Tasikmalaya, Indonesia',
        image: 'https://asset.tribunnews.com/YQldpFvQD1ZN3-G7qUx-F6RnBoo=/1200x675/filters:upscale():quality(30):format(webp):focal(0.5x0.5:0.5x0.5)/jabar/foto/bank/originals/Universitas-Siliwangi-Unsil-Tasikmalaya-11111.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSboy2lk8kBiB3vbzYv0cAi7uSfBQYGhc_7cTH3p27FqA&s=10',
    },
    {
        name: 'Universitas Jenderal Soedirman',
        location: 'Purwokerto, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1SpY5NP_JXeZplzqNV0BnCw4UJ-6TWSC3qX0z7-3xUQ&s=10',
        logo: 'https://upload.wikimedia.org/wikipedia/id/6/6d/Logo_Unsoed.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Universitas Pendidikan Indonesia',
        location: 'Bandung, Indonesia',
        image: 'https://s3.ap-southeast-1.amazonaws.com/maukuliah/gallery/001034/UPI-thumbnail.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkfQ8uwUZeFIYwa2ViYZyLREP7WNbKKeTy7ZbWpRs_1A&s=10',
    },
    {
        name: 'UPN Veteran Jawa Timur',
        location: 'Surabaya, Indonesia',
        image: 'https://masuk-ptn.com/images/product/d953a33fcb62a2cb6fd4fbbf7902cfd2a95712ea.png',
        logo: 'https://upload.wikimedia.org/wikipedia/id/1/12/Logo_UPN_Veteran_Jawa_Timur.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Universitas Muhammadiyah Semarang',
        location: 'Semarang, Indonesia',
        image: 'https://reg.pmb.unimus.ac.id/assets/media/unimus/taman.jpg',
        logo: 'https://upload.wikimedia.org/wikipedia/id/b/b7/Logo-Universitas-Muhammadiyah-Semarang.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Universitas Islam Bandung',
        location: 'Bandung, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjCnGOKLSd3iPTazERVUfxuY5mAyH4qZaNIC95_OKhYzaiyFgKDPwxCB0&s=10',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/Lambang-Universitas_Islam_Bandung.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Universitas Tarumanegara',
        location: 'Jakarta, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl86AGKyPnAEFiakLU8jGjnl1MHwaOlNX2xRa-L2RnkDBEXXO1uo6LQS4&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVKYk11_9o-65yTGpeULqSkolMKWssKUWNfSdTH2tLtTrZrEIbHG96XTGz&s=10',
    },
    {
        name: 'ITN Yogyakarta',
        location: 'Yogyakarta, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1tWb0-xuK9KTUjQ12I4UF1YampQvqfuFqY3ecotEniE_muMKT_c1kPpPE&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnCdqg6OZkc2ukTOXY_xCkWWCABFgYv3Jp69ky_1jX0Q&s=10',
    },
    {
        name: 'ITPLN',
        location: 'Jakarta, Indonesia',
        image: 'https://danacita-website-v3-prd.s3.ap-southeast-3.amazonaws.com/website_v3/images/Gedung_IT_PLN.original.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvQ0RYemMJ8rLNUiJgor5rDj1zKzIFTe-vIfpbTON8Fw&s=10',
    },
    {
        name: 'President University',
        location: 'Bekasi, Indonesia',
        image: 'https://danacita-website-v3-prd.s3.ap-southeast-3.amazonaws.com/website_v3/images/kampus_president_university.original.jpg',
        logo: 'https://upload.wikimedia.org/wikipedia/en/a/ae/President_University_Logo.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Telkom University',
        location: 'Bandung, Indonesia',
        image: 'https://telkomuniversity.ac.id/wp-content/uploads/2020/08/08-18-PTS-no1.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQJGciz_MV7EDDBfriL-qWeOaJxQRFO2y25EhqlIh8eg&s=10',
    },
    {
        name: 'ULBI',
        location: 'Bandung, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSa-31IcAHG4weBsnrOwOxIB-xQWvD2Ejtl-gPBGV3Hw&s=10',
        logo: 'https://ulbi.ac.id/wp-content/uploads/2025/03/LOGO-ULBI-WIDE-DARK.png',
    },
    {
        name: 'Universitas Mercu Baktijaya',
        location: 'Pekanbaru, Indonesia',
        image: 'https://agv-api.mercubuana.ac.id//uploads/media/file-1719452762517-587213665.jpeg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF_Z7ejqeinxbD7kVHbjYdSdFyvdQSmQ2YmDur0Bb73t8W_QfK-OIMGudI&s=10',
    },
    {
        name: 'Universitas Muhammadiyah Yogyakarta',
        location: 'Bantul, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh2ek8AHTMae6vjhhFfl2Bt2Uc_Tx_bmA_qPI3QowbbDxfLnZk2eJVJMg&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiUmT0OuBFYachB8qVALTSRjiG2gDOapFshT62k8KRhw&s=10',
    },
    {
        name: 'Universitas Karya Husada Semarang',
        location: 'Semarang, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtpZJOD0NOBVoCRHgNklkGXg-3EIghRlBi2FIU4i2wJQ&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiTANN0M1fqXT9qUsAoGo91VFh-2HPRLVyWAip-425tQ&s=10',
    },
    {
        name: 'Universitas Muhammadiyah Surakarta',
        location: 'Sukoharjo, Indonesia',
        image: 'https://news.ums.ac.id/id/wp-content/uploads/sites/2/2025/04/Foto-Web-News-UMS.zip-fotoweb-2-6.jpeg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsXmbl7hpIqWGyQNFCvCtKMT22fqHB0r_ofTKFLYUNDQ&s=10',
    },
    {
        name: 'Universitas Semarang',
        location: 'Semarang, Indonesia',
        image: 'https://warta.usm.ac.id/wp-content/uploads/2022/12/IMG-20221230-WA0003.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwSt42qQHEpz9g7ZSrt9lruYogsbF8gDw6Xpe3Nk_bUw&s=10',
    },
    {
        name: 'Universitas Swadaya Gunung Jati',
        location: 'Cirebon, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQmsyhwXXDLpcjxVUMvXEPsN8VXQHleBKlgrHejgE7Cw&s=10',
        logo: 'https://upload.wikimedia.org/wikipedia/id/9/92/Logo_Unswagati.jpg?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Universitas Tazkia',
        location: 'Bogor, Indonesia',
        image: 'https://tazkia.ac.id/storage/slides/01M2MJVEYR9VRB77ZQHMAK0YDQ.jpeg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMxfXRhYITip67EPOizVystktMvsAB3zEaY3_Burgv8w&s=10',
    },
    {
        name: 'PEM Akamigas',
        location: 'Cepu, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd_n7mRaIuxBaTdY-JA18uyQFMonsYzhaWclIrbnnKrEERSInN088eatg&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_NmN-jQfdk8ds-PMOEc43Jvc75aWKsRpDvKZrYa1hPw&s=10',
    },
    {
        name: 'STMI Jakarta',
        location: 'Jakarta, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn4KQyicQT4_YW1K-ySweYi_o1NHRdWruLulBTFnsDpPfnmQJX9FAIwTs&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT7weJqcPBWfkcHKeORQFcBhf_iiGqOTDFQtE3ZrZjTA&s=10',
    },
    {
        name: 'UIN Malang',
        location: 'Malang, Indonesia',
        image: 'https://blog-edutore-partner.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2020/05/07145919/foto_Universitas-Islam-Negeri-Maulana-Malik-Ibrahim.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyi8FytVKeN6JkWhFzEP0p9rKaPcWup28LIIPblxyDEQ&s=10',
    },
    {
        name: 'UIN Bandung',
        location: 'Bandung, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8wrYbQ763Fdx6n03_q753LSZcrHVR4mVY5YRFDw4FtfA3bhwz8K2wZrnQ&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg1NQRp6udyFLvwmAupvxUPvAm_lbzvCwGSOc_kA0FvA&s=10',
    },
    {
        name: 'UIN Jakarta',
        location: 'Tangerang Selatan, Indonesia',
        image: 'https://asset.uinjkt.ac.id/uploads/fmXyXwZY/2025/07/uin-rektorat-copy.jpg',
        logo: 'https://upload.wikimedia.org/wikipedia/id/a/a3/Logo_UIN_Syarif_Hidayatullah_Jakarta.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'UIN Yogyakarta',
        location: 'Yogyakarta, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTldE0Ft3UUIzTupZrIWrDtds259JLIs9utv-josLdYaRi9c0GuZbsIj0w&s=10',
        logo: 'https://upload.wikimedia.org/wikipedia/id/c/c6/Logo_UIN_Sunan_Kalijaga.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'UIN Cirebon',
        location: 'Cirebon, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgIVCHY2jQdD_x04DWfo1sIHOcehCO-ezQSwTBuO68H9ZfZBUbp0HI5nR3&s=10',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Logo-UINSSC-696x858.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Politeknik Negeri Jakarta',
        location: 'Depok, Indonesia',
        image: 'https://kelaskaryawan.com/wp-content/uploads/2026/01/pnj-678x381-1.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp5f4jGqWe_MhKOEcFXJ28pWezpjCEhb8LFQGEte-gag&s=10',
    },
    {
        name: 'Politeknik Negeri Bandung',
        location: 'Bandung, Indonesia',
        image: 'https://masuk-ptn.com/images/product/3189cb801995c76650b90bc117ee25001d6f4209.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9xOBXNpx0KFMVwXGVzk9dqTDanE7rDE1THalBH9_bdQ&s=10',
    },
    {
        name: 'Politeknik Negeri Semarang',
        location: 'Semarang, Indonesia',
        image: 'https://polines.ac.id/images/hero/hero_bg_1794462445_164-lcp.webp',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq7XjrNLa6oFCa_JfKrWbBgtQo3Pzb5LkbsR3bm4L6hA&s=10',
    },
    {
        name: 'Politeknik Astra',
        location: 'Bekasi, Indonesia',
        image: 'https://s3-websites-blogs.dcds.my.id/belajaritumemangasyik.com/2022/12/politeknik-astra-2.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJZTlQRBrcprSrHZ1QJ5Ccw0wsmAfj1IVn0EPkDzxU8i7-ykGmPuHK4Lk&s=10',
    },
    {
        name: 'Politeknik Negeri Batam',
        location: 'Batam, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaxu8eqqxyVh7GSG13BjlX8QaedkY4nE87OosAqlxYwnmGP2l31NANfgY&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpVBYkVvOrTnB5yA3MNIbxVTAYpGLgOBZ2x05uKDPvcw&s=10',
    },
    {
        name: 'Politeknik Manufaktur Bandung',
        location: 'Bandung, Indonesia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLbfCBfwqy1dsVdgMLRwklNt5Cmo9tbw5T-qbIQTt5U4rBhYdp-rZaMMU&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtjSBUQvl-MqmSNgEkKOodlSjNn_MKpP62Cg97pIwXb2Z0p0DmoqmmMKg&s=10',
    },
    {
        name: 'Politeknik Kesehatan Jakarta',
        location: 'Jakarta, Indonesia',
        image: 'https://www.poltekkesjakarta1.ac.id/wp-content/uploads/2021/01/54Gedung-Baru.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqiCe2g5axtiHx-sLqzPCXRIVhSLacgSrEO3L0LRSoTQ&s=10',
    },
    {
        name: 'Study in Saudi Arabia',
        location: 'Saudi Arabia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfp38A2hWUNvoTetKEdbrDc2v3r0Al2FR5CuhJCLXVKA&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYCJqetcysvvuuwUyyjmRlCblf7CMNm19XrtI_Tf8ugA&s=10',
    },
    {
        name: 'Study in Australia',
        location: 'Australia',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCF7SELlEbUm9qCiuizcXIaJFrkXy4sMV9D7ayPmccIo2ZaZrlY42xrbbr&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2JvYBCqLmPSmkFhsRJpqtC9GAijp45-sZFnwdLdF1Bw&s=10',
    },
    {
        name: 'Study in China',
        location: 'China',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2dAZfNUgZab2_zYT3faR_UhSBJycu8k3ssOwsKTz-wzM0FSyFFdsJVYbQ&s=10',
        logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Flag_of_the_People%27s_Republic_of_China.svg/250px-Flag_of_the_People%27s_Republic_of_China.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
    },
    {
        name: 'Study in Germany',
        location: 'Germany',
        image: 'https://cdn.sanity.io/images/nxpteyfv/goguides/2bf36f0d5bb919b4772603e6d8852f3fdc4bdd96-1600x1066.jpg',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Germany.svg?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Study in Malaysia',
        location: 'Malaysia',
        image: 'https://asset.kompas.com/crops/l0gL2_XRNbTjZeOoKO7vuzUschw=/4x0:1504x1000/1200x800/data/photo/2022/09/22/632c563de179e.jpg',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqJYtOa406EUu6wjzYWvTrfmwUtrjElEyXSK0vw_ocYA&s=10',
    },
    {
        name: 'Study in Egypt',
        location: 'Egypt',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGu6Ql8zCmjDRvb48QQ_lN3kQ-Eh9X2I8y_U3S5ODxUQ&s=10',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Flag_of_Egypt.svg?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
    {
        name: 'Study in France',
        location: 'France',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0abut4-eBdcDk-O8YppG_ZzMWtmlhCzMykG8k6p60QA&s=10',
        logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQal_mNlMpFPdH9haKz84jo9Mtsv9alUPXqnSJTIaEtMw&s=10',
    },
    {
        name: 'Study in Turkey',
        location: 'Turkey',
        image: 'https://www.ausimm.com/globalassets/_stock-images-and-photography/adobestock_125712112_1600x600.jpg',
        logo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Flag_of_Turkey.svg/1280px-Flag_of_Turkey.svg.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
    },
    {
        name: 'Study in Jordan',
        location: 'Jordan',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvaCYA-4aXQ4qhzlLfRXHahnxN7cKRUUnf_fYI_aqyvJ2WK4_0XggNdu9w&s=10',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/c/c0/Flag_of_Jordan.svg?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original',
    },
];

// Urutan: 1–28 PTN, 29–43 PTS, 44–45 Kedinasan,
// 46–50 PTKIN, 51–57 Politeknik, 58–66 PTLN
const typeByIndex = (i: number): UniversityType =>
    i < 28
        ? 'PTN'
        : i < 43
          ? 'PTS'
          : i < 45
            ? 'Kedinasan'
            : i < 50
              ? 'PTKIN'
              : i < 57
                ? 'Politeknik'
                : 'PTLN';

export const UNIVERSITIES: University[] = RAW.map((u, i) => ({
    ...u,
    type: typeByIndex(i),
}));
