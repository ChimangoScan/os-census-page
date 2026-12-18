/* Facts of "A Multi-Scanner Census of the Linux Operating-System Base Images of Docker Hub"
   (SBSeg 2026, DOI 10.5753/sbseg.2026.28913). Values copied from the camera-ready LaTeX (Overleaf
   6a1068cf64b3e344a50ebf00); "src" says where. Nothing here is computed for the page. */
window.FATOS = {
  paper: {
    slug: 'os-census',
    title: 'A Multi-Scanner Census of the Linux Operating-System Base Images of Docker Hub',
    venue: 'SBSeg 2026',
    doi: '10.5753/sbseg.2026.28913',
    url: 'https://doi.org/10.5753/sbseg.2026.28913',
    code: 'https://github.com/ChimangoScan/os-census',
    page: 'https://chimangoscan.github.io/os-census-page/',
    bibtex: "@inproceedings{kapelinski2026oscensus,\n  author    = {Cristhian Kapelinski and Diego Kreutz},\n  title     = {A Multi-Scanner Census of the Linux Operating-System Base Images of Docker Hub},\n  booktitle = {Anais do XXVI Simp{\\'o}sio Brasileiro de Ciberseguran{\\c{c}}a},\n  location  = {Arma{\\c{c}}{\\~a}o dos B{\\'u}zios/RJ},\n  year      = {2026},\n  pages     = {1429--1435},\n  publisher = {SBC},\n  address   = {Porto Alegre, RS, Brasil},\n  doi       = {10.5753/sbseg.2026.28913},\n  url       = {https://sol.sbc.org.br/index.php/sbseg/article/view/44372}\n}"
  },
  authors: [
    { name: 'Cristhian Kapelinski', orcid: '0009-0005-5750-022X', site: 'https://kapelinski.dev' },
    { name: 'Diego Kreutz', orcid: '0000-0003-0830-0238', site: 'https://diegokreutz.github.io/' }
  ],
  corpus: {                         // src: Methodology
    images: 5606, distributions: 20, repositories: 21, scanners: 14, arch: 'amd64', year: 2026,
    distros: ['alpine', 'ubuntu', 'debian', 'centos', 'busybox', 'amazonlinux', 'fedora', 'oraclelinux', 'rockylinux',
      'almalinux', 'photon', 'archlinux', 'tumbleweed', 'leap', 'kali-rolling', 'mageia', 'alt', 'cirros', 'clearlinux', 'sl'],
    axes: {                         // src: Methodology, the 14 scanners by axis
      sbom: ['Syft', 'cdxgen'], sca: ['Trivy', 'Grype', 'OSV-Scanner', 'Clair'], hardening: ['Dockle', 'Checkov'],
      secrets: ['TruffleHog', 'Gitleaks', 'detect-secrets', 'Whispers'], malware: ['ClamAV', 'YARA-Hunter'] },
    pairsSummed: 1025210, pairsDistinct: 710739, inflation: 1.44, rhoSummedVsDedup: 0.86   // src: Methodology, Counting
  },
  rq1: {                            // src: RQ1, mean critical+high findings per image
    debian: 329, debianN: 2641, debianSD: 375, centos: 206, centosN: 10, oraclelinux: 190, photon: 174,
    amazonlinux: 160, rockylinux: 128, alpine: 84, ubuntu: 79, almalinux: 69,
    fewOrNone: ['Fedora', 'Arch', 'ALT', 'Kali', 'Mageia', 'openSUSE Tumbleweed']
  },
  rq2: {                            // src: RQ2, mean total findings by image age
    byAge: [ { age: 'under 6 months', mean: 289 }, { age: '6 to 12 months', mean: 366 }, { age: '1 to 2 years', mean: 381 },
      { age: '2 to 4 years', mean: 548 }, { age: 'over 4 years', mean: 1118 } ],
    rho: 0.27, criticalOldest: 95.8, criticalNewest: 86.8
  },
  rq3: {                            // src: RQ3, (image, CVE) pairs
    jaccardTrivyGrype: 0.36, jaccardOthersMax: 0.13,
    pairs: { Grype: 636000, Trivy: 323000, Clair: 50000, 'OSV-Scanner': 16000 }   // text says 636k, 323k, 50k, 16k
  },
  rq4: {                            // src: RQ4
    unpullablePct: 8, unpullableFraction: 'one in twelve', schema: 'manifest schema 1',
    overHalf: ['centos', 'busybox'], aboutAThird: ['ubuntu'], under3pct: ['debian', 'archlinux', 'rockylinux'],
    centosEol: 'June 2024', centosPulls: 'over a billion', centosRankPulls: 5, centosPullsB: 1.2   // intro: fifth most-pulled, 1.2 billion
  },
  rq5: {                            // src: RQ5, standardized coefficients
    betaAge: 0.44, betaPackages: 0.15, betaSize: -0.23, betaPulls: -0.07, betaUbuntuPackages: 0.53, betaAlmaPackages: 0.65,
    busyboxPackages: 1, mageiaPackages: 250
  },
  other: {                          // src: Beyond vulnerabilities, Appendix
    secretsFlaggedPct: 83, yaraFlaggedPct: 85, validatedPerAxis: 1100, truePositives: 0, upperBoundPct: 0.35,
    secretSampleFrom: 26892, yaraSampleFrom: 13348, finalSecretDetections: 44339, finalYaraDetections: 20157
  },
  related: [
    { title: 'Vulnerabilities, Secrets and Misconfiguration in the Highest-Exposure Docker Hub Images', venue: 'arXiv 2026',
      paper: 'https://arxiv.org/abs/2608.02669', page: 'https://chimangoscan.github.io/chimangoscan-page/', code: 'https://github.com/ChimangoScan/chimangoscan' },
    { title: 'A Uniform Random-Sample Security Measurement of Docker Hub Images', venue: 'SBSeg 2026',
      paper: 'https://chimangoscan.github.io/chimango-baseline-page/assets/paper/chimango-baseline.pdf', page: 'https://chimangoscan.github.io/chimango-baseline-page/', code: 'https://github.com/ChimangoScan/chimango-baseline' },
    { title: 'CryptoCensus: Cryptographic Posture and Post-Quantum Readiness of Docker Hub', venue: 'SBSeg 2026 (WTICG)',
      paper: 'https://cristhiankapelinski.github.io/cryptocensus-page/assets/paper/cryptocensus.pdf', page: 'https://cristhiankapelinski.github.io/cryptocensus-page/', code: 'https://github.com/CristhianKapelinski/cryptocensus' }
  ]
};
