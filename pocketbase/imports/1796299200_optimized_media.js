// Run once against a backed-up database with PORTFOLIO_OPTIMIZED_MEDIA set.
migrate(app => {
 const root=$os.getenv('PORTFOLIO_OPTIMIZED_MEDIA');
 if(!root)throw new Error('Set PORTFOLIO_OPTIMIZED_MEDIA.');
 const plans=[
  {
    "slug": "montbeliard-trois-lieux",
    "id": "ewr0ped089u7kl9",
    "status": "published",
    "expected": [
      {
        "id": "hdbgzuix4d32keo",
        "image": "budniak_ruslana_c1_affiches_montbeliard_bcxm79gunj.png",
        "type": "image",
        "position": 1
      },
      {
        "id": "zrf4lnw56av8fyp",
        "image": "budniak_ruslana_c1_affiches_montbeliard_17ehmviqnj.png",
        "type": "image",
        "position": 2
      },
      {
        "id": "z1kh75dus082d5u",
        "image": "budniak_ruslana_c1_affiches_montbeliard_temple_zmjqd7tnn4.png",
        "type": "image",
        "position": 3
      }
    ],
    "replacements": [
      {
        "id": "hdbgzuix4d32keo",
        "file": "chateau.jpg",
        "position": 1
      },
      {
        "id": "zrf4lnw56av8fyp",
        "file": "theatre.webp",
        "position": 2
      },
      {
        "id": "z1kh75dus082d5u",
        "file": "temple.webp",
        "position": 3
      }
    ],
    "remove": []
  },
  {
    "slug": "eclovoix",
    "id": "7p8wzapbjq4gtvx",
    "status": "published",
    "expected": [
      {
        "id": "f01vwk8jmllkmgf",
        "image": "cover_qsf36qjlya.png",
        "type": "image",
        "position": 1
      },
      {
        "id": "nn294u0t0396mtj",
        "image": "eclo_1_njqwrha94w.png",
        "type": "image",
        "position": 2
      },
      {
        "id": "6y3m2epx7qg8eid",
        "image": "interface_2xs92khxst.png",
        "type": "image",
        "position": 3
      },
      {
        "id": "q31bfu5x9ynp99l",
        "image": "eclo_3_fs8s2svp6m.png",
        "type": "image",
        "position": 4
      }
    ],
    "replacements": [
      {
        "id": "f01vwk8jmllkmgf",
        "file": "eclovoix-1.webp",
        "position": 1
      },
      {
        "id": "q31bfu5x9ynp99l",
        "file": "eclovoix-2.webp",
        "position": 2
      }
    ],
    "remove": [
      "nn294u0t0396mtj",
      "6y3m2epx7qg8eid"
    ]
  },
  {
    "slug": "carnaval-des-profondeurs",
    "id": "o9ll2z2j71pteg3",
    "status": "published",
    "expected": [
      {
        "id": "jmfbzlz94xvur9g",
        "image": "5mw5b6mx0zr_orldordjyi.png",
        "type": "image",
        "position": 1
      },
      {
        "id": "ya4oycjvtxbhm55",
        "image": "interior_1_m9crtf6woa.png",
        "type": "image",
        "position": 2
      },
      {
        "id": "799u3zqvdnl0c78",
        "image": "interior_2_vpx0zfmz9u.png",
        "type": "image",
        "position": 3
      }
    ],
    "replacements": [
      {
        "id": "jmfbzlz94xvur9g",
        "file": "carnaval-1.webp",
        "position": 1
      },
      {
        "id": "ya4oycjvtxbhm55",
        "file": "carnaval-2.webp",
        "position": 2
      }
    ],
    "remove": [
      "799u3zqvdnl0c78"
    ]
  },
  {
    "slug": "depuis-ma-fenetre",
    "id": "vysbffe6q14y79z",
    "status": "published",
    "expected": [
      {
        "id": "bq4k9w1vm8debk2",
        "image": "14as3nbgeyy_naa9y27n60.png",
        "type": "image",
        "position": 1
      },
      {
        "id": "swcz0dxraolbrih",
        "image": "207q0810usp_6ndprfmthp.png",
        "type": "image",
        "position": 2
      },
      {
        "id": "6uj0xyq5tq13z9s",
        "image": "3x65y6zsby4_fd893djv2g.png",
        "type": "image",
        "position": 3
      }
    ],
    "replacements": [
      {
        "id": "bq4k9w1vm8debk2",
        "file": "depuis-ma-fenetre-1.webp",
        "position": 1
      },
      {
        "id": "swcz0dxraolbrih",
        "file": "depuis-ma-fenetre-2.webp",
        "position": 2
      }
    ],
    "remove": [
      "6uj0xyq5tq13z9s"
    ]
  },
  {
    "slug": "le-cycle",
    "id": "hpj4klhit08kky7",
    "status": "published",
    "expected": [
      {
        "id": "yxd7iev5xb25d1f",
        "image": "1f37565vo5q_oehnxox80d.png",
        "type": "image",
        "position": 1
      },
      {
        "id": "05q4awb0ksftsur",
        "image": "2ybdtoyf5h4_ojt62qbjdj.png",
        "type": "image",
        "position": 2
      },
      {
        "id": "qepp1cv2y0ti38l",
        "image": "34v3o1syxev_qenrw8yo15.png",
        "type": "image",
        "position": 3
      }
    ],
    "replacements": [
      {
        "id": "yxd7iev5xb25d1f",
        "file": "le-cycle-1.webp",
        "position": 1
      },
      {
        "id": "05q4awb0ksftsur",
        "file": "le-cycle-2.webp",
        "position": 2
      }
    ],
    "remove": [
      "qepp1cv2y0ti38l"
    ]
  },
  {
    "slug": "l-appel-des-profondeurs",
    "id": "ru2jels17h0yqfc",
    "status": "published",
    "expected": [
      {
        "id": "y2f74tff6gafx2x",
        "image": "5fwbkygt58k_g7uujr9ygr.png",
        "type": "image",
        "position": 1
      },
      {
        "id": "vaiw5og6lu7c415",
        "image": "2gmgdnraaj1_0n8ohkm9l4.png",
        "type": "image",
        "position": 2
      },
      {
        "id": "kxpocda20satfwc",
        "image": "3ep2ea7u2kk_mwig0kl2dx.png",
        "type": "image",
        "position": 3
      }
    ],
    "replacements": [
      {
        "id": "y2f74tff6gafx2x",
        "file": "appel-1.webp",
        "position": 1
      },
      {
        "id": "vaiw5og6lu7c415",
        "file": "appel-2.webp",
        "position": 2
      }
    ],
    "remove": [
      "kxpocda20satfwc"
    ]
  },
  {
    "slug": "les-histoires-qu-elle-porte-en-elle",
    "id": "rd1l4qu044wxxbk",
    "status": "published",
    "expected": [
      {
        "id": "rivnjkou7lzi42j",
        "image": "68680aryxap_novjh3ilf5.png",
        "type": "image",
        "position": 1
      },
      {
        "id": "d96b93uabgm545n",
        "image": "2fnx87gk94l_4ddirclyxs.png",
        "type": "image",
        "position": 2
      },
      {
        "id": "3pl2zlahsxjbr1s",
        "image": "3xan6w21po3_cicywtx6za.png",
        "type": "image",
        "position": 3
      }
    ],
    "replacements": [
      {
        "id": "rivnjkou7lzi42j",
        "file": "les-histoires-porte-1.webp",
        "position": 1
      },
      {
        "id": "d96b93uabgm545n",
        "file": "les-histoires-porte-2.webp",
        "position": 2
      }
    ],
    "remove": [
      "3pl2zlahsxjbr1s"
    ]
  },
  {
    "slug": "le-ressac",
    "id": "b1am4a7xcsberuo",
    "status": "published",
    "expected": [
      {
        "id": "64dk05bfn10q4zw",
        "image": "15gf5t2k6b4_lfsxd4nrdv.png",
        "type": "image",
        "position": 1
      },
      {
        "id": "plgu7jlzsg7c3tj",
        "image": "2n5q44cgyug_jezs6kb73g.png",
        "type": "image",
        "position": 2
      },
      {
        "id": "ywolg2hwdrfn60t",
        "image": "3erefonjpz0_wmitrb2ey9.png",
        "type": "image",
        "position": 3
      }
    ],
    "replacements": [
      {
        "id": "64dk05bfn10q4zw",
        "file": "le-ressac-1.webp",
        "position": 1
      },
      {
        "id": "plgu7jlzsg7c3tj",
        "file": "le-ressac-2.webp",
        "position": 2
      }
    ],
    "remove": [
      "ywolg2hwdrfn60t"
    ]
  },
  {
    "slug": "la-lumiere-qui-voit",
    "id": "b4luy3cff8e1uyx",
    "status": "published",
    "expected": [
      {
        "id": "bys62fh9o9mxoqs",
        "image": "16nnbem8d9e_zvlsymir8b.png",
        "type": "image",
        "position": 1
      },
      {
        "id": "zhx9gzmkdgwo67e",
        "image": "2tdbwceo4wn_r43r5qd2me.png",
        "type": "image",
        "position": 2
      }
    ],
    "replacements": [
      {
        "id": "bys62fh9o9mxoqs",
        "file": "la-lumiere-qui-voit-1.webp",
        "position": 1
      },
      {
        "id": "zhx9gzmkdgwo67e",
        "file": "la-lumiere-qui-voit-2.webp",
        "position": 2
      }
    ],
    "remove": []
  },
  {
    "slug": "l-immensite-de-la-mer",
    "id": "r0g6j837xu4y1vy",
    "status": "published",
    "expected": [
      {
        "id": "fdbe4gblouo8seq",
        "image": "7fxai38m83g_4t99xmbisc.png",
        "type": "image",
        "position": 1
      },
      {
        "id": "yrnpg24fhna3gbg",
        "image": "2lm50t1dv83_jl0kei0uqi.png",
        "type": "image",
        "position": 2
      }
    ],
    "replacements": [
      {
        "id": "fdbe4gblouo8seq",
        "file": "immensite-de-la-mer-1.webp",
        "position": 1
      },
      {
        "id": "yrnpg24fhna3gbg",
        "file": "immensite-de-la-mer-2.webp",
        "position": 2
      }
    ],
    "remove": []
  },
  {
    "slug": "dans-la-vase-des-eaux-profondes",
    "id": "9ecyro0up4ueu12",
    "status": "published",
    "expected": [
      {
        "id": "bg09u4etwwmepam",
        "image": "74km8b6pnkn_qp09qvglqz.png",
        "type": "image",
        "position": 1
      },
      {
        "id": "guxg684w6jjw7k4",
        "image": "2e0oio9yemh_k0mnfbm7ps.png",
        "type": "image",
        "position": 2
      },
      {
        "id": "h2lvvai0nwwhnv2",
        "image": "3nkxlnq0ecr_c0lw9u980p.png",
        "type": "image",
        "position": 3
      }
    ],
    "replacements": [
      {
        "id": "bg09u4etwwmepam",
        "file": "dans-la-vase-1.jpg",
        "position": 1
      },
      {
        "id": "guxg684w6jjw7k4",
        "file": "dans-la-vase-2.jpg",
        "position": 2
      }
    ],
    "remove": [
      "h2lvvai0nwwhnv2"
    ]
  },
  {
    "slug": "cielixir",
    "id": "tctcz1uel7p9iwk",
    "status": "published",
    "expected": [
      {
        "id": "pd4wswjgak2hbms",
        "image": "cielixir_1_mbpyk7f4i6.png",
        "type": "image",
        "position": 1
      }
    ],
    "replacements": [
      {
        "id": "pd4wswjgak2hbms",
        "file": "cielixir.webp",
        "position": 1
      }
    ],
    "remove": []
  },
  {
    "slug": "riviera",
    "id": "cej5si9kka1xbg6",
    "status": "published",
    "expected": [
      {
        "id": "g9vxymrl8f8yhzj",
        "image": "2ap10q8eyg_9paqb4ptfx.svg",
        "type": "image",
        "position": 1
      }
    ],
    "replacements": [
      {
        "id": "g9vxymrl8f8yhzj",
        "file": "la-riviera.jpg",
        "position": 1
      }
    ],
    "remove": []
  },
  {
    "slug": "la-fanfa-comtoise",
    "id": "iopme093qvo46ek",
    "status": "published",
    "expected": [
      {
        "id": "j413oia0izijk9i",
        "image": "festival_v2613gwweq.png",
        "type": "image",
        "position": 1
      }
    ],
    "replacements": [
      {
        "id": "j413oia0izijk9i",
        "file": "la-fanfa-comptoise.webp",
        "position": 1
      }
    ],
    "remove": []
  },
  {
    "slug": "effet-matilda",
    "id": "fu406cxdewb3i17",
    "status": "published",
    "expected": [
      {
        "id": "y9234bs1l640zm3",
        "image": "sofia_wshz45dw79.jpg",
        "type": "image",
        "position": 1
      }
    ],
    "replacements": [
      {
        "id": "y9234bs1l640zm3",
        "file": "effet-matilda.webp",
        "position": 1
      }
    ],
    "remove": []
  },
  {
    "slug": "retro",
    "id": "h9u3aheczt3akv2",
    "status": "published",
    "expected": [
      {
        "id": "5511mffz1hh0plq",
        "image": "retro_xyisltsln0.svg",
        "type": "image",
        "position": 1
      }
    ],
    "replacements": [
      {
        "id": "5511mffz1hh0plq",
        "file": "retro.webp",
        "position": 1
      }
    ],
    "remove": []
  },
  {
    "slug": "planete",
    "id": "3eovovvfeb2wcrm",
    "status": "published",
    "expected": [
      {
        "id": "do1f6xxlw584amg",
        "image": "planet_t9p9dkew9f.png",
        "type": "image",
        "position": 1
      }
    ],
    "replacements": [
      {
        "id": "do1f6xxlw584amg",
        "file": "planete.webp",
        "position": 1
      }
    ],
    "remove": []
  },
  {
    "slug": "monde-sous-marin",
    "id": "d9l72e6qstrjefq",
    "status": "published",
    "expected": [
      {
        "id": "yhxvs5zeznbyodl",
        "image": "orcas_l0px8eivoq.png",
        "type": "image",
        "position": 1
      }
    ],
    "replacements": [
      {
        "id": "yhxvs5zeznbyodl",
        "file": "monde-sous-marin.jpg",
        "position": 1
      }
    ],
    "remove": []
  },
  {
    "slug": "terrasse",
    "id": "4fn37vzedyjr4oh",
    "status": "published",
    "expected": [
      {
        "id": "8wvx2awqclhicxo",
        "image": "terrace_j1x9tmal8c.png",
        "type": "image",
        "position": 1
      }
    ],
    "replacements": [
      {
        "id": "8wvx2awqclhicxo",
        "file": "terrasse-au-soleil.webp",
        "position": 1
      }
    ],
    "remove": []
  },
  {
    "slug": "ailes-de-feuilles",
    "id": "wie76mddb3ivftk",
    "status": "published",
    "expected": [
      {
        "id": "3xd3owktifwu0xk",
        "image": "projection_tkybtsd2ta.png",
        "type": "video",
        "position": 1
      },
      {
        "id": "rxfxgjxdv3yvd2k",
        "image": "sketch_fbc3d0rss3.png",
        "type": "image",
        "position": 2
      }
    ],
    "replacements": [
      {
        "id": "rxfxgjxdv3yvd2k",
        "file": "ailes.webp",
        "position": 2
      }
    ],
    "remove": []
  },
  {
    "slug": "brutalisme",
    "id": "2jteyfksckyisjd",
    "status": "published",
    "expected": [
      {
        "id": "juqyh4czvicg4me",
        "image": "brutalisme_5omh2bonso.png",
        "type": "image",
        "position": 1
      }
    ],
    "replacements": [
      {
        "id": "juqyh4czvicg4me",
        "file": "brutalisme.webp",
        "position": 1
      }
    ],
    "remove": []
  },
  {
    "slug": "tiktak",
    "id": "secl08u9hyon9pp",
    "status": "published",
    "expected": [
      {
        "id": "u7ljxa20r156wwv",
        "image": "tiktak_p0a0qynkpn.png",
        "type": "image",
        "position": 1
      }
    ],
    "replacements": [
      {
        "id": "u7ljxa20r156wwv",
        "file": "tik-tak.webp",
        "position": 1
      }
    ],
    "remove": []
  },
  {
    "slug": "climat-montbeliard",
    "id": "jj9r5v7gbujv19m",
    "status": "published",
    "expected": [
      {
        "id": "cmootwqdt06uvow",
        "image": "climat_cfqw3beinw.png",
        "type": "image",
        "position": 1
      }
    ],
    "replacements": [
      {
        "id": "cmootwqdt06uvow",
        "file": "annes-chaudes.webp",
        "position": 1
      }
    ],
    "remove": []
  }
];
 for(const plan of plans){
  const project=app.findRecordById('projects',plan.id);
  if(project.getString('slug')!==plan.slug || project.getString('status')!==plan.status)throw new Error('Changed project: '+plan.slug);
  const rows=app.findRecordsByFilter('project_media','project = {:project}','position',0,0,{project:plan.id});
  if(rows.length!==plan.expected.length)throw new Error('Changed gallery: '+plan.slug);
  for(const old of plan.expected){
   const row=rows.find(r=>r.id===old.id);
   if(!row || row.getString('image')!==old.image || row.getString('type')!==old.type || row.getInt('position')!==old.position)throw new Error('Changed media: '+old.id);
  }
  for(const replacement of plan.replacements)replacement.upload=$filesystem.fileFromPath(root+'/'+replacement.file);
 }
 app.runInTransaction(tx=>{
  for(const plan of plans){
   const project=tx.findRecordById('projects',plan.id);
   project.set('status','draft');tx.save(project);
   for(const id of plan.remove)tx.delete(tx.findRecordById('project_media',id));
   for(const replacement of plan.replacements){
    const row=tx.findRecordById('project_media',replacement.id);
    row.set('image',replacement.upload);row.set('media_url','');row.set('position',replacement.position);tx.save(row);
   }
   project.set('status',plan.status);tx.save(project);
  }
 });
 console.log('Optimized media: '+plans.reduce((n,p)=>n+p.replacements.length,0)+' replaced, '+plans.reduce((n,p)=>n+p.remove.length,0)+' removed.');
});
