// All business details live here. Replace the sample values.
export const biz = {
  // Get this at web3forms.com using the email where you want messages.
  web3formsKey: 'a60b8338-085e-4fe0-8442-93cee3d4fa7a',
  phone: '+383 44 000 000', email: 'hello@elnanails.example', address: 'Your Street 1, Prishtinë',
  instagram: 'https://instagram.com/', facebook: 'https://facebook.com/',
  hours: [['Monday to Friday', '09:00–18:00'], ['Saturday', '10:00–16:00'], ['Sunday', 'Closed']],
}
// Sample stock photos: check each one and swap in your own work.
export const img = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`
export const photos = ['1604654894610-df63bc536371','1632345031435-8727f6897d53','1519014816548-bf5fe059798b','1607779097040-26e80aa78e66','1610992015732-2449b76344bc','1600948836101-f9ffda59d250','1560066984-138dadb4c035','1571290274554-6a2eaa771e5f']
export const services = [
  // category, name, description, minutes, from €, photo index
  ['Overlays','Gel Nails','A glossy, chip-resistant colour cured on your natural nail.',60,25,0],
  ['Overlays','BIAB Nails','Builder gel that strengthens natural nails as they grow.',75,30,2],
  ['Extensions','Acrylic Nails','Durable sculpted nails in the shape you choose.',120,40,3],
  ['Extensions','Nail Extensions','Added length with a light, natural-looking finish.',120,45,7],
  ['Extensions','Nail Refills','Fill the regrowth and refresh shape and colour.',75,25,1],
  ['Care','Manicure','Shaping, cuticle care and a hand massage.',45,15,5],
  ['Art','French Manicure','Soft pink base with a fine, clean tip.',60,28,4],
  ['Art','Nail Art & Designs','Hand-painted details made around your idea.',30,10,6],
].map(([category,name,text,mins,price,p]) => ({category,name,text,mins,price,photo:photos[p]}))
export const gallery = ['French Nails','Nude Nails','Gel Nails','Nail Art','Elegant Designs','French Nails','Nude Nails','Nail Art'].map((tag,i)=>({tag,photo:photos[i]}))
export const reviews = [['Sample client A','My set stayed neat and glossy for weeks.'],['Sample client B','Calm studio, careful work, exactly the shade I wanted.'],['Sample client C','The French tips were fine and even. Lovely.']]