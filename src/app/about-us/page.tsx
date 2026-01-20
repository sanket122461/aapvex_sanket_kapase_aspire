import React from "react";

export default function AboutUsPage() {
  return (
    <main className="pt-8  bg-gray-50">

      {/* HERO SECTION */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0b1444]">
            About AAPVEX Technologies
          </h1>
          <p className="mt-6 max-w-4xl mx-auto text-lg text-gray-600 leading-relaxed">
            Most of the candidates are facing the common problem that they have spent years in learning the courses but while they came to do actual work in industry then they will be feel the lack of knowledge to do that practical work ,AAPVEX Technologies found that gap put solution to fill this gap.We have not kept too much syllabus in the course structure, we actually focus on  what the manager is expecting from that position, how teams work together ,it is designed totally industry oriented course. By this successfully completion of this course candidate will  work independently inside the organisation.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <h2 className="text-3xl font-bold text-[#0b1444] mb-6">
            Who We Are
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Aapvex Technologies know the struggle of the peoples facing unnecessarily not because they are weak in knowledge, but because nobody tells them beyond classroom and examination.They just give the knowledge and the classroom never explain the office pressure, the office environment, expectations and processes this lot of confusions affect the people confidence.
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            We worked closely with freshers ,professional and career switchers . Fresher needs clear career guidance ,professional are filling stuck in their work and  there is no progress in the salary structure or no in promotion and the career switchers are in search of stable career  growth or stability in their job. Our role he is to give guidance according to their need and help them to think clearly about their next step.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-10">
          <h3 className="text-xl font-semibold text-[#0b1444] mb-5">
            What We Do
          </h3>
          <p className="text-gray-600 leading-relaxed">
            We are providing training in areas like technology platform, HR related courses  or system , data related courses and business focused skills but we never cover everything under the course. Actually we teach what the organisations exactly needs, what that specific role require ,what they need to do their daily task and how the professionals handle them.
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            We focusing on core understanding ,not by polishing the course the learners will easily adjust in the environment of  team or companies when they move.
          </p>
        </div>
      </section>

      {/* TRAINING APPROACH */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#0b1444] text-center mb-12">
            Our Training Approach
          </h2>

          <p className="max-w-4xl mx-auto text-center text-gray-600 mb-12 leading-relaxed">
            When students came in our institute that time they are confused about their career or about their road map but due to this we kept our Training approach very simple as they will not make more confused about their career.Completing the course is not the finish line but feeling confident while giving or facing to interview and handling the real responsibilities that much matters.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Practical learning over theory-heavy sessions",
              "Realistic understanding of job roles",
              "Career clarity & professional communication",
              "Continuous guidance throughout learning",
            ].map((item, index) => (
              <div
                key={index}
                className="border rounded-xl p-6 text-center shadow-sm hover:shadow-md transition"
              >
                <p className="font-medium text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-[#0b1444] text-center mb-10">
          Why Learners Choose AAPVEX Technologies
        </h2>

        <p className="text-gray-600 leading-relaxed max-w-5xl mx-auto mb-4">
          People you will trust on earth because are they connected with because of our honesty we always speak honest we don't make fake promises more short quotes no promise of overnight success week clearly told them efforts is needed have to struggle initially and the growth actually happens over time. That honestly bills trust on us
        </p>

        <p className="text-gray-600 leading-relaxed max-w-5xl mx-auto mb-4">
          Students value for the clear explanations, our practical approach and  our teams steady support while they are preparing for the new job or job change ,for preparing interviews .Our idea is only to support students or people. We are not bombarding the courses on students.
        </p>
      </section>


      {/* COMMITMENT */}
      <section className="bg-gray-100 py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-[#0b1444] mb-6">
            Our Commitment
          </h2>
          <p className="text-gray-600 leading-relaxed max-w-4xl mx-auto">
            We are always serious about our responsibilities. Our training methods are reviewed frequently as  the industry expectation changes then  our course content are also  changes accordingly. Career never grow in one night it grows by continuous efforts for preparation and consistency in work.Honest work and counselling the students is much more to grow Aapvex  Technologies.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#0b1444] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Build your career with Aapvex Technologies
          </h2>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto mb-8">
            Weather you are starting your career or upgrading your skills or thinking to switching the domain fields  the Aapvex Technologies aim to stand behind you with training and giving knowledge which will make sense in your life .We don't see ourself as a just place of study ,we see ourself as a part of your career successful journey.
          </p>
          <p className="text-xl font-semibold mb-10">
            Move with clarity. <br />
            Learn, Grow & Build — with AAPVEX Technologies.
          </p>

          <button className="bg-white text-[#0b1444] px-10 py-4 rounded-lg font-semibold hover:bg-gray-200 transition">
            Take the Next Step
          </button>
        </div>
      </section>

    </main>
  );
}
