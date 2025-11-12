import { motion } from "framer-motion";
import AnimatedCard from "../components/ui/AnimatedCard.jsx";
import PageTransition from "../components/ui/PageTransition.jsx";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const About = () => {
  const features = [
    {
      title: "Connected Care",
      desc: "Unify appointments, records, and prescriptions under one roof with seamless integration.",
      delay: 0,
    },
    {
      title: "Role-based Access",
      desc: "Provide secure, tailored experiences for patients, doctors, hospitals, and admins.",
      delay: 0.1,
    },
    {
      title: "Privacy & Security",
      desc: "Strong authentication, encrypted communications, and comprehensive audit trails.",
      delay: 0.2,
    },
  ];

  const missionPoints = [
    {
      title: "Accessibility",
      desc: "We adhere to WCAG 2.1 AA guidelines, ensuring keyboard navigation, contrast compliance, and responsive layouts.",
      delay: 0.4,
    },
    {
      title: "Interoperability",
      desc: "Built with modular APIs and standardized schemas to integrate with existing systems and workflows.",
      delay: 0.5,
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-5xl">

            {/* Header */}
            <motion.h1
              className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-600"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              About Health Sync
            </motion.h1>

            <motion.p
              className="text-gray-700 text-lg mb-6"
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
            >
              Health Sync is a modern healthcare platform designed to streamline care
              delivery and improve access. We bring together patients, doctors, and
              hospitals to provide a connected, secure, and efficient healthcare
              experience.
            </motion.p>

            {/* Feature Cards */}
            <motion.div
              className="grid md:grid-cols-3 gap-6 mb-12"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {features.map(({ title, desc, delay }, idx) => (
                <AnimatedCard key={idx} delay={delay}>
                  <motion.div
                    variants={fadeInUp}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <h3 className="text-xl font-semibold mb-2">{title}</h3>
                    <p className="text-gray-600">{desc}</p>
                  </motion.div>
                </AnimatedCard>
              ))}
            </motion.div>

            {/* Mission Section */}
            <motion.h2
              className="text-3xl font-extrabold mb-4"
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              viewport={{ once: true }}
            >
              Our Mission
            </motion.h2>

            <motion.p
              className="text-gray-700 mb-4"
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              viewport={{ once: true }}
            >
              We believe that healthcare should be accessible, transparent, and
              coordinated. Our mission is to reduce friction in care delivery and
              empower stakeholders with intuitive tools that simplify complex workflows.
            </motion.p>

            <motion.p
              className="text-gray-700 mb-8"
              initial="hidden"
              whileInView="visible"
              variants={fadeInUp}
              viewport={{ once: true }}
            >
              By leveraging modern design and secure infrastructure, Health Sync ensures
              that critical health information is available when and where it's needed,
              without compromising privacy or usability.
            </motion.p>

            {/* Mission Cards */}
            <motion.div
              className="grid md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {missionPoints.map(({ title, desc, delay }, idx) => (
                <AnimatedCard key={idx} delay={delay}>
                  <motion.div variants={fadeInUp}>
                    <h3 className="font-semibold mb-2">{title}</h3>
                    <p className="text-gray-600 text-sm">{desc}</p>
                  </motion.div>
                </AnimatedCard>
              ))}
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default About;
