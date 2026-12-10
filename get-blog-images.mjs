// Downloads the 18 photos for "The Southpaw Revolution" into cricket/images/southpaw/
// Run:  node get-blog-images.mjs      (needs Node.js 18 or newer)
import { mkdir, writeFile, access } from "node:fs/promises";

const IMAGES = [
  {
    "file": "abhishek-1.jpg",
    "url": "https://images.openai.com/static-rsc-4/plawFOMHSbzOYTpSTgiqfahUt_0MmBdUq7oDT_oxmDYGdWbYI-tzVh2JgVH8nzjL2Xv1Rh31Hsve82_bWC73pIA0opyRcDB0-DTWa2BsNk65FTQGBI8EC_V4sYxriRkrWTNMPcUIRNBBmR_jh9SkEkWwFQzkUsqvo7UlxaujG1M?purpose=inline"
  },
  {
    "file": "abhishek-2.jpg",
    "url": "https://images.openai.com/static-rsc-4/nE4oxIiTqCs5v3Vg5ADpD2HNAlCAjWoklX91WD6HWhop8HGmSaICHmP-PbkIHoduCtFFRIIBm5nDbKcJfP8E6Wxq55UCS6qu4zQVtBe2Ss6AXNiBQAAKJOdNp2rhm_XbkXW2P5Wd-zabRHtRtmuXD_uELEb-SEiNE2gJZYPcrJc?purpose=inline"
  },
  {
    "file": "abhishek-3.jpg",
    "url": "https://images.openai.com/static-rsc-4/MutjwFM0hQH71cUbsav0D5DusUYDRS1XKJ3iuVL4cOXXk0xJ08Qq0xcEeGauZf8rNchLol8gj4ip5iDB6XRwyvX2QJ11FqHOIPQlg8Bbrd3htx7XEVzlsSutzkz0-8hAHJOr4IL1pvCVfNvmhut7xngLZvF9Ajy2EE0fyu0aAIY?purpose=inline"
  },
  {
    "file": "arya-1.jpg",
    "url": "https://images.openai.com/static-rsc-4/c3j5w3szPZoPj89acOT2zfDnDxV6Bs3ofSAZ8p5yJXwncQfw49DEd78Rf5JY4uOkMjw-nEdmjA6ZYmgA9hyXJGClkieQn6Vl7I0PJzPCoWln0Vg7Citb9ZGvObkzfLcN-cuGIobodogQCNZkdWfT5Z3R4QTK1IKsqY2WC3bBvv4?purpose=inline"
  },
  {
    "file": "arya-2.jpg",
    "url": "https://images.openai.com/static-rsc-4/retMvNnK7_w2Joljtm63gKY8lea6cwgFPLDxQUa-9QLLQxA4s7vfxyZbByrF2chHOmPJq2U01JFrdB9s4rzbYNj2xPhmiSUGZHUAaSEEtAI2HoXXgK3Ay9NeMNkRQX2_1d5brvHgv4rNe9Kyx4B2MnsU1-k32jAJuAGDScdhDj0?purpose=inline"
  },
  {
    "file": "arya-3.jpg",
    "url": "https://images.openai.com/static-rsc-4/CD-iSf7PmJYCja_2hSTk43ioe4L-e8VqIrQknjWkAyICI0pWDTdApJ4PPF4yYOl6AHfEDimv5jA8FQTcqujkOEMT0WokxY20a4tX3xE8FjWYGsFeKtYe2XaErkPwI2QOCJWfhFX_56dow7v7hQUs8jgrPqNyHV_0rZq1TtLisIM?purpose=inline"
  },
  {
    "file": "jaiswal-1.jpg",
    "url": "https://images.openai.com/static-rsc-4/cSSXfb6i3XTdqzNf7J8sq1yq_0q_Yh8l8LdZnmlfpwR-VyYgJ4yUaDMzXYqjL-OsswtKhfVrXcp7V6o5W74RXdGKREkPK1Ov70Ynqj9T9Yr2cF1DUloRkH25fbtY0qSUFxOQ6VQrqYWh0A0byAmV2Em1sEVm8CCIuUeE6eiqeeTgNl2Vu20iu5ZQxOSx_ZhU?purpose=inline"
  },
  {
    "file": "jaiswal-2.jpg",
    "url": "https://images.openai.com/static-rsc-4/YWPBCF84WbgjXHvijOObbT2dShVlKVqItjVFJ5cFRiUjWdlh6PSLJsa5NLez0S9FSrvxtlajzEjBXTE9s1rSKmFdIT1U8V-URTk8-yJgJ0yJJhu_hXZh_DJSgHMSfJIO2wCDfYnJ6-mN7470LfwEE5m1njB6WJ3Qy_NlJvbsKbTyliXK2JBn6SbkPuRQbDO0?purpose=inline"
  },
  {
    "file": "jaiswal-3.jpg",
    "url": "https://images.openai.com/static-rsc-4/Emq1hK4d9DmlKV1cWgdcBLUKRR5_eSlc_vyQ1CdhrKPG8STa6jk57g-ESiOD29XyHk0elco8byGxJ8MHHErVFU78ZhgDVsNNe6fbT1QwriP7rTFGB4HxekbkJi47CJQ6eTjPPpVf0ZRh3G8xBwfwbh_qQoxl99Vp4ITU9XY6gR8O86epWApCBgTLs9q6MTzv?purpose=inline"
  },
  {
    "file": "kishan-1.jpg",
    "url": "https://images.openai.com/static-rsc-4/J2DE-Pf9LSR8QjfDFtqBfGbj6u9RBNltla38bYAGEsDPYHJOzKYbV_MCkDImmWp2z4C5wPfabFxm0bHNUxEoX3HLbdFvNL-hZDLGhcH1c8q0EGdrVMuVRdbFV3xSVOL0rR_diHWr6Ddty8kBBvNHCLD60_XrlFNFqtSLIb-sDwhmk5tx71JwirHAc4FaxdZ9?purpose=inline"
  },
  {
    "file": "kishan-2.jpg",
    "url": "https://images.openai.com/static-rsc-4/3H2UbqisIPQeq7-Piq4toFIYRqLl8sFV0X-1saENVXF5pSWmFWoLNxHy02ScbAfmtg4_JvM87t5bTCnCJRj6jzOpc-3vsQJl-9bx2fql_tOpgS-l5b3cRWqr2vziDvZ4BVCnSXwBmn4uoaCcYkF74lsx7J5IxtnvATx_Dwq4jChX7VPScVdlbBCWpd9bXK5A?purpose=inline"
  },
  {
    "file": "kishan-3.jpg",
    "url": "https://images.openai.com/static-rsc-4/zWm_-DSuo7dhdNFbglkaiM7MYRiwW2Gvisfp5ts74B1ePaDof8eP1IUguHNXK5KLlRB4DL3hjOCBWEl2ZiCkKh2iXlaI-5LHhSSNInVFlzPr7pxzuKmJF9Wk6ZhTpVNjo-UdWuxd_K4gIJHmkLQmcORhVhhZREaQZtuwNvx665-EYqBATJ8zsAKXX4cXChjM?purpose=inline"
  },
  {
    "file": "padikkal-1.jpg",
    "url": "https://images.openai.com/static-rsc-4/2ZFCLVWuiJrwLEHuCDXRJTfnlVxThHyHLRG3Mdn_khhabKp46bJRpxeBNUYVD8xm4CZmuRRx2RnzXvEyuacJkIhre6uTSh1amrWw-QIQroddnYBLWSeZWO0BgRArtmE2lHX3nKp5RlNy1x6uunnBp-t_Is9ykbFRUq7r7JQ03us?purpose=inline"
  },
  {
    "file": "padikkal-2.jpg",
    "url": "https://images.openai.com/static-rsc-4/i3gUfEUqcea-eP5mK_MsAlusBONg_0yizmkz5Cs8dBatSimt_tC8sS7SQ3z2fO-c5cxlC7t4N4mb9_bnjsnXiMBlzAzyT6kOuoubY412kcV7jF05chkmJQedRe-pHesx8VZmIG7kNiZUT6RWG9_I2vieWeGvs-A8xqvAU4i8u9A?purpose=inline"
  },
  {
    "file": "padikkal-3.jpg",
    "url": "https://images.openai.com/static-rsc-4/EIlk4mYbc6uEFlJ1azoHLVWPGaKel1z5KzlBBlniXusyWfgojhvLkC7-dILVRvttKewznXpULCqKfEi1_0Y4xo5amd5zWUts_PmCrW_iBa7KSTR5AqSO7y_Ek2O5MXv0RWUpHWjQgrTmsO1-JRAt1EDUnylBuc2dDxVmMfVy-oeGQQL0TQnPhP2hIH01Ku_Y?purpose=inline"
  },
  {
    "file": "vaibhav-1.jpg",
    "url": "https://images.openai.com/static-rsc-4/6ANzUIiETwp-FbWwzZOBzlcZKqr5sU4AIMtYuUeLxxGAhg6-Cs9YPJzeYdnjKMjwQ2mKLU9NrWl_tzMNPvPX8CAnJRDRGYzirtbTac9NxmQKeMZNkzGlbt5OHCVhN4Jo_NJY4TRy4E4TU-eLV4BF_3-ASp-s7-bPlqbDAnaNTvk?purpose=inline"
  },
  {
    "file": "vaibhav-2.jpg",
    "url": "https://images.openai.com/static-rsc-4/O4aLTv0Wrj3whV9ZpqwVvMh7ScEluYNNR3rfP6qEGU7j5_Lqg4wfISN0zJbMWbeWbQBRWl-6EfQNEK0qgKzgzvgpNSzfwnzgjp-R1YvYvFIPUk8hAXmnvLxYpvFXuYlrMw4cps8BwodYOywJqRhtDmzmKbLF7dxQoBepXJKyPpuC61mVEwednGnH71EvR1gL?purpose=inline"
  },
  {
    "file": "vaibhav-3.jpg",
    "url": "https://images.openai.com/static-rsc-4/ZLFfNVuiqrJ85iua1Fxqv4vLIH2Gh-oogfDVvZnP0GxMNvPJCrlMDTKnws3xxKmkF3__0rw5Q1EVzWXsYDB_b-aafgC69QW1FPEWwQWHSyCVBRzA1yrZvw2Ml908qjNh1_1mFcmKr_vVUVCk4z4rq1MDwP2eJcW4VYEowNkOlu0?purpose=inline"
  }
];

const dir = new URL("./cricket/images/southpaw/", import.meta.url);
await mkdir(dir, { recursive: true });

let ok = 0, skipped = 0;
const failed = [];
for (const { file, url } of IMAGES) {
  const target = new URL(file, dir);
  try { await access(target); skipped++; console.log("already have", file); continue; } catch {}
  try {
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 1000) throw new Error("file too small");
    await writeFile(target, buf);
    ok++; console.log("saved       ", file);
  } catch (e) {
    failed.push(file); console.log("FAILED      ", file, "-", e.message);
  }
}
console.log(`\nDone: ${ok} downloaded, ${skipped} already there, ${failed.length} failed.`);
if (failed.length) console.log("Failed files (save them manually into cricket/images/southpaw/ with these names):\n  " + failed.join("\n  "));
