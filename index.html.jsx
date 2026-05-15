import React, { useMemo, useState } from 'react';
import { Search, ShoppingBag, Star, Filter, ExternalLink, TrendingUp, Grid3X3, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const categories = [
  'ทั้งหมด',
  'ของใช้ในบ้าน',
  'สกินแคร์และความงาม',
  'อุปกรณ์ไอที',
  'เสื้อผ้าแฟชั่น',
  'ของใช้เด็กและแม่',
  'เครื่องครัว',
  'สุขภาพและของใช้ส่วนตัว',
  'อุปกรณ์การเรียน',
  'เกษตรและสวน',
  'ของแต่งบ้าน',
];

const categoryImages = {
  'ของใช้ในบ้าน': 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1200&auto=format&fit=crop',
  'สกินแคร์และความงาม': 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1200&auto=format&fit=crop',
  'อุปกรณ์ไอที': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
  'เสื้อผ้าแฟชั่น': 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=1200&auto=format&fit=crop',
  'ของใช้เด็กและแม่': 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=1200&auto=format&fit=crop',
  'เครื่องครัว': 'https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1200&auto=format&fit=crop',
  'สุขภาพและของใช้ส่วนตัว': 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
  'อุปกรณ์การเรียน': 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1200&auto=format&fit=crop',
  'เกษตรและสวน': 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1200&auto=format&fit=crop',
  'ของแต่งบ้าน': 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop',
};

const productNames = {
  'ของใช้ในบ้าน': ['กล่องเก็บของอเนกประสงค์', 'ไม้ถูพื้นรีดน้ำ', 'ชั้นวางของมินิมอล', 'ถุงขยะย่อยสลาย', 'ตะกร้าผ้าพับได้'],
  'สกินแคร์และความงาม': ['กันแดดเนื้อบางเบา', 'เซรั่มวิตามินซี', 'ครีมบำรุงผิวหน้า', 'คลีนซิ่งสูตรอ่อนโยน', 'ลิปบาล์มบำรุงริมฝีปาก'],
  'อุปกรณ์ไอที': ['สายชาร์จเร็ว Type-C', 'ขาตั้งมือถือ', 'เมาส์ไร้สาย', 'หูฟังบลูทูธ', 'แท่นวางโน้ตบุ๊ก'],
  'เสื้อผ้าแฟชั่น': ['เสื้อยืดโอเวอร์ไซซ์', 'กางเกงผ้าทรงสบาย', 'กระเป๋าสะพายข้าง', 'หมวกแก๊ปแฟชั่น', 'เสื้อเชิ้ตลินิน'],
  'ของใช้เด็กและแม่': ['ขวดนมเด็ก', 'ผ้าเช็ดตัวเด็ก', 'ของเล่นเสริมพัฒนาการ', 'กระเป๋าคุณแม่', 'แผ่นรองคลาน'],
  'เครื่องครัว': ['กล่องถนอมอาหาร', 'กระทะเคลือบกันติด', 'ช้อนส้อมสแตนเลส', 'เครื่องปั่นพกพา', 'ขวดน้ำเก็บอุณหภูมิ'],
  'สุขภาพและของใช้ส่วนตัว': ['แปรงสีฟันไฟฟ้า', 'เครื่องชั่งน้ำหนัก', 'ผ้าเช็ดหน้า', 'เจลล้างมือ', 'หมอนรองคอ'],
  'อุปกรณ์การเรียน': ['สมุดโน้ตมินิมอล', 'ปากกาเจล', 'แฟ้มเอกสาร', 'กระเป๋าดินสอ', 'ชุดไม้บรรทัด'],
  'เกษตรและสวน': ['กระถางต้นไม้', 'สายยางรดน้ำ', 'กรรไกรตัดแต่งกิ่ง', 'ดินปลูกพร้อมใช้', 'หัวฉีดน้ำปรับระดับ'],
  'ของแต่งบ้าน': ['โคมไฟตั้งโต๊ะ', 'พรมเช็ดเท้า', 'กรอบรูปไม้', 'แจกันเซรามิก', 'ม่านหน้าต่าง'],
};

function makeProducts() {
  const usableCategories = categories.filter((c) => c !== 'ทั้งหมด');
  const products = [];
  for (let i = 1; i <= 1000; i++) {
    const category = usableCategories[(i - 1) % usableCategories.length];
    const baseName = productNames[category][(i - 1) % productNames[category].length];
    const price = 29 + ((i * 17) % 970);
    const sold = 120 + ((i * 89) % 8500);
    const rating = (4.2 + ((i % 8) / 10)).toFixed(1);
    products.push({
      id: i,
      name: `${baseName} รุ่นคุ้มค่า #${i}`,
      category,
      price,
      oldPrice: Math.round(price * 1.35),
      rating,
      sold,
      image: categoryImages[category],
      affiliateUrl: 'https://affiliate.shopee.co.th/offer/product_offer',
      description: `รวมดีล${category}น่าใช้ ราคาคุ้ม เหมาะสำหรับคนที่กำลังมองหาสินค้าขายดี ใช้งานง่าย และสั่งซื้อผ่าน Shopee`,
      keywords: `${baseName}, ${category}, Shopee, ของน่าซื้อ, สินค้าขายดี, รีวิวสินค้า`,
    });
  }
  return products;
}

const products = makeProducts();

function ProductStructuredData({ product }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.image,
    description: product.description,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.sold,
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'THB',
      price: product.price,
      availability: 'https://schema.org/InStock',
      url: product.affiliateUrl,
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}

export default function ShopeeAffiliatePreviewSite() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('ทั้งหมด');
  const [sort, setSort] = useState('popular');
  const [visible, setVisible] = useState(48);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((product) => {
      const matchesCategory = category === 'ทั้งหมด' || product.category === category;
      const matchesQuery = !q || `${product.name} ${product.category} ${product.keywords}`.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    if (sort === 'price-low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a, b) => Number(b.rating) - Number(a.rating));
    if (sort === 'popular') list = [...list].sort((a, b) => b.sold - a.sold);
    return list;
  }, [query, category, sort]);

  const topProduct = filteredProducts[0] || products[0];

  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-white text-slate-900">
      <ProductStructuredData product={topProduct} />

      <section className="mx-auto max-w-7xl px-4 py-8 md:py-12">
        <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr] md:items-center">
          <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-orange-100 md:p-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
              <Sparkles className="h-4 w-4" /> รวมดีล Shopee Affiliate น่าซื้อ
            </div>
            <h1 className="text-3xl font-bold leading-tight md:text-5xl">
              เว็บพรีวิวสินค้า 1,000 ชิ้น แยกหมวด ค้นหาง่าย เหมาะทำ SEO
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
              รวมสินค้าแนะนำจาก Shopee พร้อมหมวดหมู่ยอดนิยม ปุ่มกดซื้อผ่านลิงก์ Affiliate ช่องค้นหา และโครงสร้างข้อมูลสินค้าเพื่อช่วยให้ Google เข้าใจหน้าเว็บได้ดีขึ้น
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#products">
                <Button className="w-full rounded-2xl px-6 py-6 text-base sm:w-auto">
                  <ShoppingBag className="mr-2 h-5 w-5" /> ดูสินค้าทั้งหมด
                </Button>
              </a>
              <a href="#categories">
                <Button variant="outline" className="w-full rounded-2xl px-6 py-6 text-base sm:w-auto">
                  <Grid3X3 className="mr-2 h-5 w-5" /> เลือกหมวดหมู่
                </Button>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] bg-orange-600 shadow-lg">
            <img src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?q=80&w=1400&auto=format&fit=crop" alt="สินค้า Shopee Affiliate ขายดี" className="h-80 w-full object-cover opacity-95 md:h-[430px]" />
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-4 py-4">
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-orange-600" />
          <h2 className="text-2xl font-bold">หมวดหมู่ที่คนค้นหาและซื้อบ่อย</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {categories.filter((c) => c !== 'ทั้งหมด').map((cat) => (
            <button
              key={cat}
              onClick={() => { setCategory(cat); setVisible(48); }}
              className={`rounded-2xl border p-4 text-left text-sm font-semibold transition hover:-translate-y-1 hover:shadow-md ${category === cat ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-slate-100 bg-white text-slate-700'}`}
            >
              {cat}
              <div className="mt-1 text-xs font-normal text-slate-500">ประมาณ 100 รายการ</div>
            </button>
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-4 py-8">
        <Card className="mb-6 rounded-[2rem] border-orange-100 shadow-sm">
          <CardContent className="grid gap-3 p-4 md:grid-cols-[1fr_220px_180px]">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setVisible(48); }}
                placeholder="ค้นหา เช่น กันแดด, ชั้นวางของ, สายชาร์จ, กระถางต้นไม้"
                className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 outline-none ring-orange-200 focus:ring-4"
              />
            </div>
            <select value={category} onChange={(e) => { setCategory(e.target.value); setVisible(48); }} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none ring-orange-200 focus:ring-4">
              {categories.map((cat) => <option key={cat}>{cat}</option>)}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 outline-none ring-orange-200 focus:ring-4">
              <option value="popular">ขายดีสุด</option>
              <option value="rating">คะแนนสูงสุด</option>
              <option value="price-low">ราคาต่ำไปสูง</option>
              <option value="price-high">ราคาสูงไปต่ำ</option>
            </select>
          </CardContent>
        </Card>

        <div className="mb-4 flex items-center justify-between text-sm text-slate-500">
          <div className="flex items-center gap-2"><Filter className="h-4 w-4" /> พบ {filteredProducts.length.toLocaleString()} รายการ</div>
          <div>แสดง {Math.min(visible, filteredProducts.length).toLocaleString()} รายการแรก</div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.slice(0, visible).map((product) => (
            <Card key={product.id} className="group overflow-hidden rounded-[1.5rem] border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-orange-700 shadow-sm">{product.category}</div>
              </div>
              <CardContent className="p-4">
                <h3 className="line-clamp-2 min-h-[3rem] text-base font-bold leading-6">{product.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{product.description}</p>
                <div className="mt-3 flex items-center gap-2 text-sm">
                  <span className="flex items-center gap-1 font-semibold text-amber-600"><Star className="h-4 w-4 fill-current" /> {product.rating}</span>
                  <span className="text-slate-400">ขายแล้ว {product.sold.toLocaleString()}</span>
                </div>
                <div className="mt-3 flex items-end justify-between gap-2">
                  <div>
                    <div className="text-xl font-extrabold text-orange-600">฿{product.price.toLocaleString()}</div>
                    <div className="text-xs text-slate-400 line-through">฿{product.oldPrice.toLocaleString()}</div>
                  </div>
                  <a href={product.affiliateUrl} target="_blank" rel="nofollow sponsored noopener noreferrer">
                    <Button className="rounded-xl">
                      ไป Shopee <ExternalLink className="ml-1 h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {visible < filteredProducts.length && (
          <div className="mt-8 text-center">
            <Button variant="outline" className="rounded-2xl px-8 py-6" onClick={() => setVisible((v) => v + 48)}>
              โหลดสินค้าเพิ่ม
            </Button>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="rounded-[2rem] border-orange-100 bg-white shadow-sm md:col-span-2">
            <CardContent className="p-6 md:p-8">
              <h2 className="text-2xl font-bold">รีวิวสินค้า Shopee น่าซื้อ แยกตามหมวดหมู่ยอดนิยม</h2>
              <p className="mt-4 leading-8 text-slate-600">
                เว็บไซต์นี้รวบรวมสินค้า Shopee ที่เหมาะสำหรับผู้ที่กำลังค้นหาของใช้ในบ้าน สกินแคร์ อุปกรณ์ไอที เครื่องครัว ของใช้เด็ก เสื้อผ้าแฟชั่น ของแต่งบ้าน และสินค้าเกษตร โดยจัดหมวดหมู่ให้เลือกง่าย พร้อมราคาโดยประมาณ คะแนนสินค้า และปุ่มไปยังร้านค้าผ่านลิงก์ Affiliate เหมาะสำหรับคนที่ต้องการเปรียบเทียบสินค้าก่อนซื้อ
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-orange-50 p-4">
                  <h3 className="font-bold text-orange-700">คำค้นหาที่เหมาะกับ Google</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">รีวิวสินค้า Shopee, ของใช้ในบ้านน่าซื้อ, สกินแคร์ราคาดี, อุปกรณ์ไอทีขายดี, เครื่องครัว Shopee, ของแต่งบ้านมินิมอล</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <h3 className="font-bold text-slate-800">แนว URL ที่แนะนำ</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">/category/home-items, /category/skincare, /product/sunscreen-spf50-review, /product/type-c-fast-charger</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-orange-100 bg-white shadow-sm">
            <CardContent className="p-6 md:p-8">
              <h2 className="text-2xl font-bold">ไฟล์ที่ควรมีเพื่อให้ Google เจอ</h2>
              <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
                <p><b>1. sitemap.xml</b> รวม URL หน้าหลัก หมวดหมู่ และหน้าสินค้า</p>
                <p><b>2. robots.txt</b> อนุญาตให้ Googlebot เข้าหน้าเว็บ</p>
                <p><b>3. title/description</b> ไม่ซ้ำกันทุกหน้า</p>
                <p><b>4. Product Schema</b> ใส่ข้อมูลสินค้า ราคา คะแนน และรูป</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10">
        <Card className="rounded-[2rem] border-slate-100 bg-white shadow-sm">
          <CardContent className="p-6 md:p-8">
            <h2 className="text-2xl font-bold">คำถามที่พบบ่อยเกี่ยวกับการเลือกซื้อสินค้า Shopee</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-100 p-4">
                <h3 className="font-bold">เลือกสินค้าจากอะไรดี?</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">ควรดูราคา คะแนนรีวิว ยอดขาย รายละเอียดสินค้า รูปภาพจริง และเงื่อนไขการจัดส่งก่อนกดสั่งซื้อ</p>
              </div>
              <div className="rounded-2xl border border-slate-100 p-4">
                <h3 className="font-bold">ทำไมต้องแยกหมวดหมู่สินค้า?</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">การแยกหมวดช่วยให้ผู้ใช้ค้นหาง่ายขึ้น และช่วยให้ Google เข้าใจว่าแต่ละหน้าพูดถึงสินค้าแบบใด</p>
              </div>
              <div className="rounded-2xl border border-slate-100 p-4">
                <h3 className="font-bold">ลิงก์ Affiliate คืออะไร?</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">เป็นลิงก์แนะนำสินค้า หากมีการสั่งซื้อผ่านลิงก์ ผู้แนะนำอาจได้รับค่าคอมมิชชันตามเงื่อนไขของแพลตฟอร์ม</p>
              </div>
              <div className="rounded-2xl border border-slate-100 p-4">
                <h3 className="font-bold">ทำอย่างไรให้เว็บมีโอกาสติด Google?</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">ควรมีเนื้อหาไม่ซ้ำกันในแต่ละหน้า ใช้ชื่อหน้าชัดเจน โหลดเร็ว รองรับมือถือ มี sitemap และส่ง URL เข้า Google Search Console</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="mt-8 border-t bg-white px-4 py-8 text-center text-sm text-slate-500">
        เว็บไซต์นี้เป็นเว็บพรีวิวสินค้าและอาจได้รับค่าคอมมิชชันจากลิงก์ Affiliate เมื่อมีการสั่งซื้อผ่านลิงก์ที่แนะนำ
      </footer>
    </main>
  );
}
