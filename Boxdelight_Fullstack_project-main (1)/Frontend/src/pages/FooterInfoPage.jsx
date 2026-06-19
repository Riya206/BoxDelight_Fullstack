import React from "react";
import { useParams } from "react-router-dom";
import ShopNavbar from "../components/ShopNavbar";
import UserFooter from "../components/UserFooter";

const pageContent = {
  contact: {
    title: "Contact information",
    sections: [
      {
        lines: [
          "Trade name: BoxDelight",
          "Phone number: 9750355779",
          "Order Enquiries: boxdelightcare@gmail.com",
          "Contact: boxdelightcare@gmail.com"
        ]
      }
    ]
  },
  terms: {
    title: "Terms of services",
    sections: [
      {
        heading: "Using BoxDelight",
        lines: [
          "By using BoxDelight, you agree to provide correct account, delivery, and payment details while placing an order.",
          "Product details, prices, offers, and availability may change when stock or business requirements change.",
          "Users must not misuse the website, submit false order information, or attempt unauthorized access."
        ]
      },
      {
        heading: "Orders and subscriptions",
        lines: [
          "Orders are confirmed only after payment or successful checkout confirmation.",
          "Subscription changes such as pause, skip, or delivery date changes must be made before the order is prepared for dispatch.",
          "Once an order is shipped, cancellation may not be available."
        ]
      }
    ]
  },
  shipping: {
    title: "Shipping policy",
    sections: [
      {
        heading: "Shipping Policy - BoxDelight",
        lines: [
          "Orders are processed and dispatched within 1 working day whenever the selected products are available.",
          "Delivery usually takes 2-5 working days for South India.",
          "Delivery may take 7-10 working days for North India, depending on location and courier availability.",
          "Orders are processed only on working days, excluding Sundays and public holidays."
        ]
      },
      {
        heading: "Delayed or undelivered orders",
        lines: [
          "If your order is delayed beyond the expected timeframe or not delivered, please contact us at boxdelightcare@gmail.com.",
          "Our team will assist you promptly with tracking and delivery updates."
        ]
      },
      {
        heading: "Important notes",
        lines: [
          "Please ensure that your delivery address and contact details are accurate while placing the order.",
          "BoxDelight is not responsible for delays or non-delivery caused by incorrect or incomplete information.",
          "Orders cannot be cancelled once shipped."
        ]
      }
    ]
  },
  privacy: {
    title: "Privacy policy",
    sections: [
      {
        heading: "Information we collect",
        lines: [
          "We collect basic account, order, address, and payment-related details needed to complete your purchase and manage your subscriptions.",
          "We may use your email or phone number to share order updates, delivery information, and support responses."
        ]
      },
      {
        heading: "How we protect your data",
        lines: [
          "Your personal information is used only for BoxDelight services such as orders, delivery, support, and account management.",
          "We do not sell your personal details to third parties.",
          "Users can update saved addresses and account details from their dashboard."
        ]
      }
    ]
  }
};

const FooterInfoPage = () => {
  const { page } = useParams();
  const content = pageContent[page] || pageContent.contact;

  return (
    <div style={styles.page}>
      <ShopNavbar />

      <main style={styles.container}>
        <h1 style={styles.title}>{content.title}</h1>

        <div style={styles.card}>
          {content.sections.map((section, index) => (
            <section key={index} style={styles.section}>
              {section.heading && (
                <h2 style={styles.heading}>{section.heading}</h2>
              )}

              <ul style={styles.list}>
                {section.lines.map((line, lineIndex) => (
                  <li key={lineIndex} style={styles.line}>
                    {line.includes("boxdelightcare@gmail.com") ? (
                      <>
                        {line.split("boxdelightcare@gmail.com")[0]}
                        <a
                          href="mailto:boxdelightcare@gmail.com"
                          style={styles.emailLink}
                        >
                          boxdelightcare@gmail.com
                        </a>
                        {line.split("boxdelightcare@gmail.com")[1]}
                      </>
                    ) : (
                      line
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>

      <UserFooter />
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f5f5"
  },

  container: {
    maxWidth: "980px",
    margin: "0 auto",
    padding: "50px 24px"
  },

  title: {
    textAlign: "center",
    fontSize: "54px",
    margin: "0 0 34px",
    fontWeight: "600"
  },

  card: {
    background: "#fff",
    borderRadius: "22px",
    padding: "34px 42px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
    borderLeft: "5px solid #f59e0b"
  },

  section: {
    marginBottom: "28px"
  },

  heading: {
    fontSize: "28px",
    margin: "0 0 16px"
  },

  list: {
    margin: 0,
    paddingLeft: "22px"
  },

  line: {
    color: "#4b5563",
    fontSize: "18px",
    lineHeight: 1.8,
    marginBottom: "8px"
  },

  emailLink: {
    color: "#f59e0b",
    textDecoration: "none",
    fontWeight: "600"
  }
};

export default FooterInfoPage;
