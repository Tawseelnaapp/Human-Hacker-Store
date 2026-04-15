import { motion } from "framer-motion";

const REVIEWS = [
  {
    name: "Sarah K.",
    role: "Marathon Runner",
    image: "/images/testimonial-1.png",
    rating: 5,
    text: "I've tried dozens of supplement brands over the years. HumanHacking is in a completely different league. The Performance stack has transformed my training recovery — I feel the difference within days, not weeks.",
    product: "Performance Stack",
  },
  {
    name: "Marcus T.",
    role: "Entrepreneur & Dad",
    image: "/images/testimonial-2.png",
    rating: 5,
    text: "The Deep Sleep formula is genuinely life-changing. I'm sleeping 7 hours and waking up more rested than when I used to sleep 9. The back support device has also been incredible for my lower back pain.",
    product: "Recovery Bundle",
  },
  {
    name: "Dr. Linda R.",
    role: "Functional Medicine Physician",
    image: "/images/testimonial-3.png",
    rating: 5,
    text: "I recommend HumanHacking to my patients because I trust the ingredient quality. The third-party testing transparency and clean formulas are exactly what I look for in a supplement brand.",
    product: "Longevity Protocol",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(count)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialSection() {
  return (
    <section className="py-24 bg-gray-50" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Real Results</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
            What our customers say
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Thousands of people have already transformed their health with HumanHacking. Here's what they're experiencing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div>
                    <div className="font-bold text-gray-900">{review.name}</div>
                    <div className="text-sm text-gray-500">{review.role}</div>
                  </div>
                </div>
                <StarRating count={review.rating} />
              </div>

              <p className="text-gray-600 leading-relaxed flex-1 text-sm mb-6">
                "{review.text}"
              </p>

              <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-xs font-medium text-gray-500">Verified purchase · {review.product}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall rating banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-center gap-6 text-center sm:text-left"
        >
          <div>
            <div className="text-5xl font-bold text-gray-900">4.9</div>
            <StarRating count={5} />
            <div className="text-sm text-gray-500 mt-1">out of 5 stars</div>
          </div>
          <div className="h-12 w-px bg-gray-200 hidden sm:block" />
          <div>
            <div className="text-2xl font-bold text-gray-900">3,200+</div>
            <div className="text-sm text-gray-500">verified reviews</div>
          </div>
          <div className="h-12 w-px bg-gray-200 hidden sm:block" />
          <div>
            <div className="text-2xl font-bold text-gray-900">98%</div>
            <div className="text-sm text-gray-500">would recommend</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
