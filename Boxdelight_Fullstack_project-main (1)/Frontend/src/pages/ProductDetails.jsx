import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaBolt,
  FaBoxOpen,
  FaCalendarAlt,
  FaCheck,
  FaHeart,
  FaMinus,
  FaPlus,
  FaShoppingCart,
  FaStar,
  FaUpload
} from "react-icons/fa";
import ShopNavbar from "../components/ShopNavbar";

const assetImages = import.meta.glob("../assets/*", {
  eager: true,
  query: "?url",
  import: "default"
});

const getProductImage = (image) => {
  if (!image) {
    return "";
  }

  if (
    image.startsWith("data:") ||
    image.startsWith("blob:") ||
    image.startsWith("http://") ||
    image.startsWith("https://")
  ) {
    return image;
  }

  const fileName = image.split(/[\\/]/).pop();
  const match = Object.entries(assetImages).find(([path]) =>
    path.toLowerCase().endsWith(`/${fileName}`.toLowerCase())
  );

  return match?.[1] || "";
};

const productInfoByName = {
  "Vitamin C Serum": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "All",
    keyBenefit: "Brightening & Glow",
    extraInfo: "-"
  },
  "Face Cleanser": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "All",
    keyBenefit: "Deep Cleansing",
    extraInfo: "-"
  },
  "Micellar Cleanser": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "All",
    keyBenefit: "Deep Cleansing",
    extraInfo: "-"
  },
  "Glow Cream": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "Dry to Normal",
    keyBenefit: "Hydration & Glow",
    extraInfo: "-"
  },
  "Vitamin E Moisturizer": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "Dry to Normal",
    keyBenefit: "Hydration & Glow",
    extraInfo: "-"
  },
  "SPF Lotion": {
    shelfLife: "36 months",
    useAfterOpening: "12 months",
    skinType: "All",
    keyBenefit: "UV Protection",
    extraInfo: "SPF 30"
  },
  "SPF 15 Water-Resistant": {
    shelfLife: "36 months",
    useAfterOpening: "12 months",
    skinType: "All",
    keyBenefit: "UV Protection",
    extraInfo: "SPF 30"
  },
  "Sheet Mask": {
    shelfLife: "18 months",
    useAfterOpening: "Single Use",
    skinType: "All",
    keyBenefit: "Instant Hydration",
    extraInfo: "One-time use"
  },
  "Mud Mask": {
    shelfLife: "18 months",
    useAfterOpening: "Single Use",
    skinType: "All",
    keyBenefit: "Instant Hydration",
    extraInfo: "One-time use"
  },
  "Frizz Serum": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "Dry, frizzy hair",
    keyBenefit: "Smooths frizz",
    extraInfo: "Use on damp hair"
  },
  "Leave-in Cream": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "Dry to normal hair",
    keyBenefit: "Softens strands",
    extraInfo: "No rinse"
  },
  "Deep Conditioner": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "Damaged hair",
    keyBenefit: "Deep repair",
    extraInfo: "Use weekly"
  },
  "Hydrating Mask": {
    shelfLife: "18 months",
    useAfterOpening: "6 months",
    skinType: "Dry hair",
    keyBenefit: "Moisture boost",
    extraInfo: "10 minute mask"
  },
  "Argan Oil": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "All hair types",
    keyBenefit: "Shine & control",
    extraInfo: "Apply 2-3 drops"
  },
  "Charcoal Shampoo": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "Oily scalp",
    keyBenefit: "Scalp detox",
    extraInfo: "Clarifying wash"
  },
  "Scalp Scrub": {
    shelfLife: "18 months",
    useAfterOpening: "9 months",
    skinType: "Flaky scalp",
    keyBenefit: "Removes buildup",
    extraInfo: "Use gently"
  },
  "Tea Tree Oil": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "Oily scalp",
    keyBenefit: "Soothes scalp",
    extraInfo: "Dilute before use"
  },
  "Aloe Gel": {
    shelfLife: "18 months",
    useAfterOpening: "6 months",
    skinType: "Sensitive skin",
    keyBenefit: "Calming hydration",
    extraInfo: "Cooling gel"
  },
  "Rose Mist": {
    shelfLife: "18 months",
    useAfterOpening: "6 months",
    skinType: "All",
    keyBenefit: "Fresh glow",
    extraInfo: "Face mist"
  },
  "Body Scrub": {
    shelfLife: "18 months",
    useAfterOpening: "9 months",
    skinType: "All",
    keyBenefit: "Smooth skin",
    extraInfo: "Use weekly"
  },
  "Bath Salt": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "All",
    keyBenefit: "Relaxation",
    extraInfo: "Soak bath"
  },
  "Body Lotion": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "Dry to normal",
    keyBenefit: "Long hydration",
    extraInfo: "Daily use"
  },
  "Cuticle Oil": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "Nails",
    keyBenefit: "Nail nourishment",
    extraInfo: "Apply nightly"
  },
  "Hand Cream": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "Dry hands",
    keyBenefit: "Soft hands",
    extraInfo: "Travel size"
  },
  "Nail Strengthener": {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "Weak nails",
    keyBenefit: "Strengthens nails",
    extraInfo: "Base coat"
  }
};

const getProductInfo = (productName) =>
  productInfoByName[productName] || {
    shelfLife: "24 months",
    useAfterOpening: "12 months",
    skinType: "All",
    keyBenefit: "Daily care support",
    extraInfo: "Regular use"
  };

const getDisplayPlanName = (plan) => {
  if (plan === "monthly") return "Monthly Subscription";
  if (plan === "quarterly") return "Quarterly Subscription";
  if (plan === "yearly") return "Yearly Subscription";
  return "Regular Buy";
};

const getErrorMessage = (error) => {
  const data = error?.response?.data;

  if (!data) return "";
  if (typeof data === "string") return data;
  if (data.message) return data.message;
  if (data.error) return data.error;

  return "";
};

const saveOrderReviewSummary = (productName, review) => {
  const key = `orderReview:${review.customerEmail}:${productName}`;

  localStorage.setItem(
    key,
    JSON.stringify({
      rating: review.rating,
      comment: review.comment,
      image: review.image || "",
      createdAt: review.createdAt || new Date().toISOString()
    })
  );
};

const getReviewStorageKey = (productName) =>
  `productReviews:${String(productName || "").trim().toLowerCase()}`;

const getStoredReviews = (productName) => {
  try {
    const saved = JSON.parse(
      localStorage.getItem(getReviewStorageKey(productName)) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const saveStoredReviews = (productName, nextReviews) => {
  localStorage.setItem(
    getReviewStorageKey(productName),
    JSON.stringify(nextReviews)
  );
};

const deleteOrderReviewSummary = (productName, email) => {
  localStorage.removeItem(`orderReview:${email}:${productName}`);
};

const CustomDropdown = ({ value, options, getLabel, onChange }) => {
  const [open, setOpen] = useState(false);
  const [hoveredOption, setHoveredOption] = useState("");

  return (
    <div style={styles.customDropdown}>
      <button
        type="button"
        style={styles.customDropdownButton}
        onClick={() => {
          setHoveredOption(value);
          setOpen(!open);
        }}
      >
        <span>{getLabel(value)}</span>
        <span style={styles.customDropdownArrow}>⌄</span>
      </button>

      {open && (
        <div style={styles.customDropdownMenu}>
          {options.map((option) => {
            const selected = option === value;
            const hovered = option === hoveredOption;
            const active = hoveredOption ? hovered : selected;

            return (
              <button
                key={option}
                type="button"
                style={{
                  ...styles.customDropdownOption,
                  ...(active ? styles.customDropdownOptionActive : {})
                }}
                onMouseEnter={() => setHoveredOption(option)}
                onMouseLeave={() => setHoveredOption("")}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
              >
                {getLabel(option)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

const planOptions = [
  "regular",
  "monthly",
  "quarterly",
  "yearly"
];

const getStoredProductStatus = (product) => {
  try {
    const statuses = JSON.parse(localStorage.getItem("boxProductStatuses") || "{}");
    const idKey = String(product?.id || "").toLowerCase();
    const nameKey = String(product?.name || "").toLowerCase();

    return statuses[idKey] || statuses[nameKey] || product?.status || "Active";
  } catch {
    return product?.status || "Active";
  }
};

const isProductUnavailable = (product) => {
  const status = String(getStoredProductStatus(product)).toLowerCase();
  const stock = Number(product?.stock);

  return status === "inactive" || (Number.isFinite(stock) && stock <= 0);
};

const ProductDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const product = location.state?.product;
  const unavailable = isProductUnavailable(product);
  const [subscribing, setSubscribing] = useState(false);
  const [showSubscribeConfirm, setShowSubscribeConfirm] = useState(false);

  const details = useMemo(
    () => ({
      description: product?.description || "No description available",
      items: product?.items || [],
      options: product?.options || []
    }),
    [product]
  );

  const [selectedItems, setSelectedItems] = useState([]);
  const [openCustomizeGroup, setOpenCustomizeGroup] = useState("");
  const [plan, setPlan] = useState(product?.plan || "regular");
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: "",
    image: ""
  });
  const [hasPurchased, setHasPurchased] = useState(false);

  useEffect(() => {
    const savedItems = product?.customizedItems || [];

    if (savedItems.length > 0) {
      setSelectedItems(
        savedItems
          .filter((item) => item?.selected)
          .map((item) => ({
            title: item.title || "Item",
            selected: item.selected
          }))
      );
      return;
    }

    setSelectedItems(
      details.options.map((optionGroup, index) => ({
          title: details.items[index] || "Item",
          selected: optionGroup[0] || ""
        }))
        .filter((item) => item.selected)
    );
  }, [details.items, details.options, product?.customizedItems]);

  useEffect(() => {
    setPlan(product?.plan || "regular");
  }, [product?.plan]);

  useEffect(() => {
    if (product?.name) {
      fetchReviews();
      checkReviewEligibility();
    }
  }, [product?.name]);

  useEffect(() => {
    if (location.state?.focusReview) {
      window.setTimeout(() => {
        document
          .getElementById("customer-reviews")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
    }
  }, [location.state?.focusReview]);

  if (!product) {
    return (
      <>
        <ShopNavbar />
        <div style={styles.emptyPage}>
          <h2>No product selected</h2>
          <button style={styles.primaryBtn} onClick={() => navigate("/products")}>
            Back to Products
          </button>
        </div>
      </>
    );
  }

  const selectedProductDetails = selectedItems.map((item) => ({
    category: item.title,
    name: item.selected,
    ...getProductInfo(item.selected)
  }));

  const prices = {
    regular: product.price || 0,
    monthly: product.price || 0,
    quarterly: (product.price || 0) * 3,
    yearly: (product.price || 0) * 12
  };

  const totalPrice = prices[plan] * quantity;
  const imageSrc = getProductImage(product.image);
  const currentUser = JSON.parse(localStorage.getItem("user"));
  const averageRating = reviews.length
    ? (
        reviews.reduce(
          (sum, review) => sum + Number(review.rating || 0),
          0
        ) / reviews.length
      ).toFixed(1)
    : "New";

  async function fetchReviews() {
    try {
      const response = await axios.get(
        "http://localhost:8080/reviews/product",
        {
          params: {
            productName: product.name
          }
        }
      );

      const backendReviews = response.data || [];
      const localReviews = getStoredReviews(product.name);
      const backendIds = new Set(backendReviews.map((review) => review.id));
      const mergedReviews = [
        ...backendReviews,
        ...localReviews.filter((review) => !backendIds.has(review.id))
      ];

      setReviews(mergedReviews);
    } catch (error) {
      console.log(error);
      setReviews(getStoredReviews(product.name));
    }
  }

  async function checkReviewEligibility() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user?.email || !product?.name) {
      setHasPurchased(false);
      return;
    }

    try {
      const response = await axios.get("http://localhost:8080/orders", {
        params: {
          email: user.email
        }
      });

      const purchased = (response.data || []).some((order) => {
        const status = (order.paymentStatus || "").toUpperCase();

        return (
          (order.boxName || "").toLowerCase() === product.name.toLowerCase() &&
          (status === "DELIVERED" ||
            status === "COMPLETED")
        );
      });

      setHasPurchased(purchased);
    } catch (error) {
      console.log(error);
      setHasPurchased(false);
    }
  }

  const removeCustomizedItem = (indexToRemove) => {
    setSelectedItems(
      selectedItems.filter((_, index) => index !== indexToRemove)
    );
  };

  const chooseCustomizedItem = (title, selected) => {
    setSelectedItems((currentItems) => {
      const existing = currentItems.find((item) => item.title === title);

      if (existing) {
        return currentItems.map((item) =>
          item.title === title ? { title, selected } : item
        );
      }

      return [...currentItems, { title, selected }];
    });
    setOpenCustomizeGroup("");
  };

  const handleReviewImage = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setReviewForm({
        ...reviewForm,
        image: reader.result
      });
    };

    reader.readAsDataURL(file);
  };

  const getCustomizedItems = () =>
    selectedItems.map((item) => ({
      title: item.title,
      selected: item.selected
    }));

  const addToCart = async () => {
    if (unavailable) return;

    const user = JSON.parse(localStorage.getItem("user"));
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartItem = {
      customerEmail: user?.email || "guest",
      productId: product.id || "",
      name: product.name,
      price: prices[plan],
      customizedItems: getCustomizedItems(),
      plan,
      quantity,
      image: product.image
    };

    cart.push(cartItem);

    localStorage.setItem("cart", JSON.stringify(cart));

    if (user?.email) {
      try {
        await axios.post("http://localhost:8080/cart", cartItem);
      } catch (error) {
        console.log(error);
      }
    }

    alert("Added to cart");
  };

  const saveToWishlist = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const wishlistKey = `wishlist:${user?.email || "guest"}`;
    const wishlist =
      JSON.parse(localStorage.getItem(wishlistKey)) ||
      JSON.parse(localStorage.getItem("wishlist")) ||
      [];
    const alreadySaved = wishlist.some(
      (item) => item.name === product.name
    );

    if (alreadySaved) {
      alert("Already saved to wishlist");
      return;
    }

    const wishlistItem = {
      customerEmail: user?.email || "guest",
      productId: product.id || "",
      name: product.name,
      customizedItems: getCustomizedItems(),
      plan,
      price: prices[plan],
      image: product.image
    };

    wishlist.push(wishlistItem);

    localStorage.setItem(wishlistKey, JSON.stringify(wishlist));
    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    if (user?.email) {
      try {
        await axios.post("http://localhost:8080/wishlist", wishlistItem);
      } catch (error) {
        console.log(error);
      }
    }

    alert("Saved to wishlist");
  };

  const buyNow = async () => {
    if (unavailable) return;

    const buyNowProduct = {
      id: product.id,
      name: product.name,
      image: product.image,
      price: prices[plan],
      plan,
      quantity,
      customizedItems: getCustomizedItems()
    };

    localStorage.setItem("buyNow", JSON.stringify(buyNowProduct));

    if (!localStorage.getItem("user")) {
      navigate("/signup");
      return;
    }

    if (plan === "regular") {
      navigate("/checkout", {
        state: {
          product: {
            ...product,
            ...buyNowProduct
          }
        }
      });
      return;
    }

    const user = JSON.parse(localStorage.getItem("user")) || {};

    try {
      setSubscribing(true);

      const response = await axios.post("http://localhost:8080/subscribe", {
        customerEmail: user.email,
        subscriptionBoxId: String(product.id || product.name),
        subscriptionBoxName: product.name,
        price: prices[plan]
      });

      const nextDelivery = new Date();
      nextDelivery.setMonth(
        nextDelivery.getMonth() +
          (plan === "yearly" ? 12 : plan === "quarterly" ? 3 : 1)
      );

      const subscription = {
        id: response.data.id,
        backendId: response.data.id,
        name: product.name,
        productId: product.id,
        plan,
        price: prices[plan],
        nextDelivery: nextDelivery.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric"
        }),
        image: product.image,
        quantity,
        customizedItems: getCustomizedItems(),
        active: true
      };

      const subscriptionKey = `subscriptions:${user.email}`;
      const existing =
        JSON.parse(localStorage.getItem(subscriptionKey)) || [];
      const subscriptionIdentity = (item) =>
        `${String(item?.productId || item?.name || "").toLowerCase()}::${String(
          item?.plan || ""
        ).toLowerCase()}`;
      const nextSubscriptions = [
        ...existing.filter(
          (item) => subscriptionIdentity(item) !== subscriptionIdentity(subscription)
        ),
        subscription
      ];

      localStorage.setItem(
        subscriptionKey,
        JSON.stringify(nextSubscriptions)
      );
      localStorage.setItem("buyNow", JSON.stringify(subscription));
      localStorage.removeItem("subscriptionManageMode");

      setShowSubscribeConfirm(false);
      navigate("/subscription-schedule", {
        state: {
          subscription,
          mode: "subscribe"
        }
      });
    } catch (error) {
      alert(getErrorMessage(error) || "Unable to create subscription");
    } finally {
      setSubscribing(false);
    }
  };

  const submitReview = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please signin to write a review");
      navigate("/signin");
      return;
    }

    if (!reviewForm.comment.trim()) {
      alert("Please write your review");
      return;
    }

    try {
      const reviewPayload = {
        productName: product.name,
        customerEmail: user.email,
        customerName: user.name || user.email,
        rating: Number(reviewForm.rating),
        comment: reviewForm.comment
      };

      if (reviewForm.image) {
        reviewPayload.image = reviewForm.image;
      }

      const localReview = {
        ...reviewPayload,
        id: `local-${Date.now()}`,
        createdAt: new Date().toISOString()
      };

      try {
        const response = await axios.post(
          "http://localhost:8080/reviews",
          reviewPayload
        );
        localReview.id = response.data?.id || localReview.id;
      } catch (error) {
        if (error?.response?.status && error.response.status !== 404) {
          throw error;
        }
      }

      const nextReviews = [
        localReview,
        ...getStoredReviews(product.name).filter(
          (review) =>
            review.customerEmail?.toLowerCase() !==
            user.email?.toLowerCase()
        )
      ];

      saveStoredReviews(product.name, nextReviews);

      saveOrderReviewSummary(product.name, {
        ...localReview
      });
      alert("Review added successfully");
      setReviewForm({
        rating: 5,
        comment: "",
        image: ""
      });
      setReviews((currentReviews) => [
        localReview,
        ...currentReviews.filter(
          (review) =>
            review.customerEmail?.toLowerCase() !==
            user.email?.toLowerCase()
        )
      ]);
    } catch (error) {
      alert(
        getErrorMessage(error) ||
          "Only purchased users can review this product"
      );
    }
  };

  const deleteReview = async (reviewId) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user?.email) {
      alert("Please signin to delete your review");
      return;
    }

    try {
      await axios.delete(`http://localhost:8080/reviews/${reviewId}`, {
        params: {
          email: user.email
        }
      });

      alert("Review deleted successfully");
      deleteOrderReviewSummary(product.name, user.email);
      fetchReviews();
    } catch (error) {
      alert(
        getErrorMessage(error) ||
          "Unable to delete review"
      );
    }
  };

  const getDeliveryText = () => {
    if (plan === "monthly") return "Delivered every month";
    if (plan === "quarterly") return "Delivered every 3 months";
    if (plan === "yearly") return "Delivered every year";
    return "One-time delivery";
  };

  const getNextDeliveryDate = () => {
    const date = new Date();

    if (plan === "monthly") {
      date.setMonth(date.getMonth() + 1);
    } else if (plan === "quarterly") {
      date.setMonth(date.getMonth() + 3);
    } else if (plan === "yearly") {
      date.setFullYear(date.getFullYear() + 1);
    } else {
      date.setDate(date.getDate() + 5);
    }

    return date.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  const getCustomizeGroupStyle = (index) => ({
    ...styles.customizeGroup
  });

  return (
    <>
    <style>
      {`
        .boxdelight-select option:checked {
          background: #f59e0b;
          color: #ffffff;
        }

        .boxdelight-select:focus option:checked {
          box-shadow: 0 0 0 100px #f59e0b inset;
          background: #f59e0b;
          color: #ffffff;
        }
      `}
    </style>
    <ShopNavbar />
    <div style={styles.container}>
      <div style={styles.main}>
        <div style={styles.imageSection}>
          {imageSrc ? (
            <img src={imageSrc} style={styles.image} alt={product.name} />
          ) : (
            <div style={styles.imageFallback}>{product.name}</div>
          )}
          <div style={styles.imageDescription}>
            <h1 style={styles.imageTitle}>{product.name}</h1>
            <p style={styles.imageText}>
              {details.description} This box is made for users who want a simple,
              useful routine without buying every product separately.
            </p>
            <p style={styles.imageText}>
              It includes carefully selected products that support cleansing,
              nourishment, hydration, protection, and regular self-care based on
              the box category.
            </p>
            <p style={styles.imageText}>
              You can remove any selected item from the customize row, compare
              the changed product details instantly, select regular purchase or
              subscription, and place the order with your preferred quantity.
            </p>
            <p style={styles.imageText}>
              The box is arranged to feel complete for daily use, gifting, trial
              routines, and planned monthly care, with every selected item shown
              clearly before checkout.
            </p>
          </div>
        </div>

        <div style={styles.details}>
          <h3>Customize Your Box</h3>

          <div style={styles.customizeChipBox}>
            <div style={styles.customizeColumnGrid}>
              {details.items.map((title, groupIndex) => {
                const options = details.options[groupIndex] || [];
                const selectedForGroup = selectedItems.find(
                  (item) => item.title === title
                )?.selected;
                const open = openCustomizeGroup === title;

                return (
                  <div key={title} style={getCustomizeGroupStyle(groupIndex)}>
                    <button
                      type="button"
                      style={{
                        ...styles.customizeGroupTitle,
                        ...(open ? styles.customizeGroupTitleOpen : {})
                      }}
                      onClick={() =>
                        setOpenCustomizeGroup(open ? "" : title)
                      }
                    >
                      <span>{title}</span>
                      <span style={styles.customizeDropdownArrow}>
                        {open ? "^" : "v"}
                      </span>
                    </button>

                    {open && (
                      <div style={styles.customizeGroupItems}>
                        {options.map((option) => (
                        <button
                          key={`${title}-${option}`}
                          type="button"
                          style={{
                            ...styles.customizeOption,
                            ...(selectedForGroup === option
                              ? styles.customizeOptionSelected
                              : {})
                          }}
                          onClick={() => chooseCustomizedItem(title, option)}
                        >
                          {option}
                        </button>
                      ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {selectedItems.length > 0 ? (
              <div style={styles.selectedCustomizeBox}>
                {selectedItems.map((item, index) => (
                  <button
                    key={`${item.title}-${item.selected}-${index}`}
                    type="button"
                    style={styles.customizeChip}
                    onClick={() => removeCustomizedItem(index)}
                  >
                    <span>{item.selected}</span>
                    <span style={styles.customizeChipClose}>x</span>
                  </button>
                ))}
              </div>
            ) : (
              <p style={styles.emptyCustomizeText}>
                No customized items selected.
              </p>
            )}
          </div>

          <div style={styles.descriptionBox}>
            <h3 style={styles.descriptionTitle}>Product Description</h3>

            <div style={styles.descriptionTableWrap}>
              <table style={styles.descriptionTable}>
                <thead>
                  <tr>
                    <th style={styles.descriptionTh}>Type</th>
                    <th style={styles.descriptionTh}>Product</th>
                    <th style={styles.descriptionTh}>Shelf Life</th>
                    <th style={styles.descriptionTh}>Use After Opening</th>
                    <th style={styles.descriptionTh}>Skin Type</th>
                    <th style={styles.descriptionTh}>Key Benefit</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedProductDetails.map((item, index) => (
                    <tr key={`${item.category}-${item.name}-${index}`}>
                      <td style={styles.descriptionTd}>{item.category}</td>
                      <td style={styles.descriptionTd}>{item.name}</td>
                      <td style={styles.descriptionTd}>{item.shelfLife}</td>
                      <td style={styles.descriptionTd}>{item.useAfterOpening}</td>
                      <td style={styles.descriptionTd}>{item.skinType}</td>
                      <td style={styles.descriptionTd}>{item.keyBenefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h3 style={{ marginTop: "20px" }}>Subscription Plan</h3>
          <CustomDropdown
            value={plan}
            options={planOptions}
            getLabel={getDisplayPlanName}
            onChange={setPlan}
          />

          <h2>Total: {"\u20B9"}{totalPrice}</h2>
          <p style={styles.deliveryText}>{getDeliveryText()}</p>
          <p style={styles.deliveryText}>
            Next Delivery: {getNextDeliveryDate()}
          </p>

          <div style={{ marginTop: "15px" }}>
            <p style={{ fontWeight: "600", marginBottom: "6px" }}>Quantity</p>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button
                style={styles.qtyBtn}
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>
              <span style={styles.qtyText}>{quantity}</span>
              <button
                style={styles.qtyBtn}
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
          </div>

          <div style={styles.buttonContainer}>
            <button
              style={{
                ...styles.btn,
                ...(unavailable ? styles.disabledBtn : {})
              }}
              onClick={addToCart}
              disabled={unavailable}
            >
              Add to Cart
            </button>

            <button style={styles.btn} onClick={saveToWishlist}>
              Save Customized Box
            </button>

            <button
              style={{
                ...styles.buyBtn,
                ...(unavailable ? styles.outOfStockBtn : {})
              }}
              onClick={() =>
                plan === "regular" ? buyNow() : setShowSubscribeConfirm(true)
              }
              disabled={unavailable || subscribing}
            >
              {unavailable
                ? "Out of Stock"
                : plan === "regular"
                  ? "Buy Now"
                  : subscribing
                    ? "Subscribing..."
                    : "Subscribe Now"}
            </button>
          </div>
        </div>
      </div>

      {showSubscribeConfirm && (
        <div style={styles.confirmOverlay} role="presentation">
          <div style={styles.confirmDialog} role="dialog" aria-modal="true">
            <h2 style={styles.confirmTitle}>Confirm Subscription</h2>
            <p style={styles.confirmText}>
              Are you sure you want to subscribe to {product.name}?
            </p>
            <div style={styles.confirmActions}>
              <button
                type="button"
                style={styles.confirmNoBtn}
                onClick={() => setShowSubscribeConfirm(false)}
                disabled={subscribing}
              >
                No
              </button>
              <button
                type="button"
                style={styles.confirmYesBtn}
                onClick={buyNow}
                disabled={subscribing}
              >
                {subscribing ? "Subscribing..." : "Yes"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div id="customer-reviews" style={styles.reviewSection}>
          <div style={styles.sectionHeader}>
            <div>
              <h2 style={styles.sectionTitle}>Customer Reviews</h2>
            </div>
            <span style={styles.reviewCount}>{reviews.length} reviews</span>
          </div>

          <div style={styles.reviewLayout}>
            <div style={styles.reviewDisplay}>
              {reviews.length === 0 ? (
                <div style={styles.emptyReviews}>
                  No reviews yet for this product.
                </div>
              ) : (
                <div style={styles.reviewList}>
                  {reviews.map((review) => (
                    <article key={review.id} style={styles.reviewLine}>
                      <div style={styles.reviewLineText}>
                        <span style={styles.reviewStars}>
                          {Array.from({ length: Number(review.rating) || 0 }).map(
                            (_, index) => (
                              <FaStar key={index} />
                            )
                          )}
                        </span>
                        <span>
                          <strong>{review.customerName}</strong> - {review.comment}
                        </span>
                      </div>

                      {currentUser?.email?.toLowerCase() ===
                        review.customerEmail?.toLowerCase() && (
                        <button
                          style={styles.deleteReviewBtn}
                          onClick={() => deleteReview(review.id)}
                        >
                          Delete
                        </button>
                      )}

                      {review.image && (
                        <img
                          src={review.image}
                          alt="Review upload"
                          style={styles.reviewImage}
                        />
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>

            {hasPurchased ? (
              <div style={styles.reviewForm}>
                <h3 style={styles.reviewFormTitle}>Write a Review</h3>
                <div style={styles.reviewFormGrid}>
                  <div style={styles.starPicker}>
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        style={styles.starButton}
                        onClick={() =>
                          setReviewForm({
                            ...reviewForm,
                            rating
                          })
                        }
                      >
                        <FaStar
                          color={
                            rating <= Number(reviewForm.rating)
                              ? "#f59e0b"
                              : "#d8d2cc"
                          }
                        />
                      </button>
                    ))}
                  </div>

                  <label style={styles.uploadBox}>
                    <FaUpload />
                    Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      style={styles.hiddenFile}
                      onChange={handleReviewImage}
                    />
                  </label>
                </div>

                <textarea
                  style={styles.reviewTextarea}
                  placeholder="Share your experience with this product"
                  value={reviewForm.comment}
                  onChange={(e) =>
                    setReviewForm({
                      ...reviewForm,
                      comment: e.target.value
                    })
                  }
                />

                {reviewForm.image && (
                  <img
                    src={reviewForm.image}
                    alt="Selected review"
                    style={styles.reviewPreview}
                  />
                )}

                <button style={styles.reviewButton} onClick={submitReview}>
                  Submit Review
                </button>
              </div>
            ) : (
              <div style={styles.reviewLocked}>
                <h3 style={styles.reviewFormTitle}>Write a Review</h3>
                <p>
                  Reviews can be written only after this product is purchased.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

const styles = {
  emptyPage: {
    minHeight: "60vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
    background: "#f1f1ef"
  },

 container: {
  padding: "30px",
  background: "#f3f3f3",
  minHeight: "100vh"
},
 main: {
  display: "flex",
  gap: "32px",
  marginTop: "28px",
  alignItems: "flex-start"
},
  imageSection: { flex: 1 },
  image: { width: "100%", borderRadius: "20px" },
  imageFallback: {
    width: "100%",
    minHeight: "320px",
    borderRadius: "20px",
    background: "#fff7ed",
    color: "#92400e",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    boxSizing: "border-box",
    fontSize: "28px",
    fontWeight: "800",
    textAlign: "center"
  },
  imageDescription: {
    padding: "14px 0 0",
    marginTop: "10px"
  },
  imageTitle: {
    margin: "0 0 12px",
    fontSize: "28px"
  },
  imageText: {
    margin: "0 0 12px",
    fontSize: "18px",
    lineHeight: 1.65
  },

  details: { flex: 1 },

  optionBox: {
    background: "#fff",
    border: "1px solid #e1ded9",
    padding: "0",
    marginTop: "8px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
    position: "relative"
  },
  customizeChipBox: {
    background: "#fff",
    border: "1px solid #e1ded9",
    borderRadius: "8px",
    padding: "18px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
  },
  customizeColumnGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
    gap: "12px",
    alignItems: "start",
    justifyContent: "stretch",
    width: "100%",
    maxWidth: "900px",
    margin: "0 auto"
  },
  customizeGroup: {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: "10px",
    minWidth: 0
  },
  customizeGroupTitle: {
    width: "100%",
    color: "#8a5a12",
    background: "#fff7ed",
    border: "1px solid #f1c777",
    borderRadius: "999px",
    padding: "8px 12px",
    fontWeight: "800",
    fontSize: "15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    cursor: "pointer"
  },
  customizeGroupTitleOpen: {
    background: "#f59e0b",
    color: "#fff",
    borderColor: "#f59e0b"
  },
  customizeDropdownArrow: {
    fontSize: "12px",
    marginLeft: "10px"
  },
  customizeGroupItems: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "9px",
    width: "100%"
  },
  customizeOption: {
    minHeight: "34px",
    width: "100%",
    maxWidth: "190px",
    border: "1px solid #f1c777",
    background: "#fff",
    color: "#8a5a12",
    borderRadius: "999px",
    padding: "0 12px",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "14px",
    textAlign: "center"
  },
  customizeOptionSelected: {
    background: "#fff7ed",
    color: "#f59e0b",
    borderColor: "#f59e0b"
  },
  selectedCustomizeBox: {
    marginTop: "22px",
    borderTop: "1px solid #f3e5cf",
    paddingTop: "16px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
    gap: "10px",
    alignItems: "center"
  },
  customizeChip: {
    minHeight: "34px",
    width: "100%",
    maxWidth: "210px",
    border: "1px solid #f1c777",
    background: "#fff8ed",
    color: "#8a5a12",
    borderRadius: "999px",
    padding: "0 10px 0 12px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
    fontWeight: "700",
    cursor: "pointer",
    whiteSpace: "nowrap",
    fontSize: "14px"
  },
  customizeChipClose: {
    flexShrink: 0,
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    background: "#f59e0b",
    color: "#fff",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    lineHeight: 1
  },
  emptyCustomizeText: {
    margin: 0,
    color: "#777",
    fontWeight: "600"
  },
descriptionBox: {
  background: "#fff",
  border: "1px solid #e1ded9",
  borderRadius: "8px",
  marginTop: "14px",
  padding: "14px",
  boxShadow: "0 4px 14px rgba(0,0,0,0.04)"
},
descriptionTitle: {
  margin: "0 0 12px",
  fontSize: "18px"
},
descriptionTableWrap: {
  overflowX: "auto"
},
descriptionTable: {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "14px"
},
descriptionTh: {
  textAlign: "left",
  borderBottom: "1px solid #ddd",
  padding: "9px 10px",
  whiteSpace: "nowrap",
  background: "#f8fafc"
},
descriptionTd: {
  borderBottom: "1px solid #eee",
  padding: "9px 10px",
  verticalAlign: "top"
},
buttonContainer: {
  display: "flex",
  gap: "12px",
  marginTop: "14px",
  width: "100%",
  alignItems: "stretch"
},

  buyBtn: {
    flex: 1,
    background:
      "linear-gradient(135deg, #f59e0b, #ff8c00)",
  color: "white",
  border: "none",
  height: "44px",
  borderRadius: "8px",
  fontSize: "14px",
  fontWeight: "500",
  fontFamily: "Segoe UI, sans-serif",
  letterSpacing: "0",
  cursor: "pointer",
    boxShadow: "0 4px 15px rgba(245,158,11,0.35)",
    transition: "0.3s ease"
  },
  outOfStockBtn: {
    background: "#f3f4f6",
    color: "#b91c1c",
    border: "1px solid #fecaca",
    cursor: "not-allowed",
    boxShadow: "none"
  },
  disabledBtn: {
    background: "#f3f4f6",
    color: "#9ca3af",
    border: "1px solid #e5e7eb",
    cursor: "not-allowed",
    boxShadow: "none"
  },
  confirmOverlay: {
  position: "fixed",
  inset: 0,
  background: "rgba(17, 24, 39, 0.45)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
  zIndex: 2000
},
confirmDialog: {
  width: "min(440px, 100%)",
  background: "#fff",
  borderRadius: "8px",
  padding: "28px",
  boxShadow: "0 20px 55px rgba(0,0,0,0.22)"
},
confirmTitle: { margin: "0 0 10px", fontSize: "25px" },
confirmText: { margin: "0 0 24px", color: "#555", lineHeight: 1.6 },
confirmActions: { display: "flex", justifyContent: "flex-end", gap: "12px" },
confirmNoBtn: {
  border: "1px solid #d1d5db",
  background: "#fff",
  padding: "11px 24px",
  borderRadius: "8px",
  fontWeight: 700,
  cursor: "pointer"
},
confirmYesBtn: {
  border: "none",
  background: "#f59e0b",
  color: "#fff",
  padding: "11px 24px",
  borderRadius: "8px",
  fontWeight: 700,
  cursor: "pointer"
},
deliveryText: {
  color: "#16a34a",
  marginTop: "8px",
  fontWeight: "600"
},
  change: {
    width: "100%",
    height: "32px",
    border: "none",
    outline: "none",
    color: "#8a5a12",
    cursor: "pointer",
    fontWeight: "700",
    background: "transparent"
  },

  customDropdown: {
    position: "relative",
    width: "100%"
  },

  customDropdownButton: {
    width: "100%",
    minHeight: "40px",
    border: "none",
    background: "#fff",
    color: "#8a5a12",
    borderRadius: "8px",
    padding: "0 14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    fontWeight: "700",
    cursor: "pointer",
    textAlign: "left"
  },

  customDropdownArrow: {
    color: "#8a5a12",
    fontSize: "18px",
    lineHeight: 1
  },

  customDropdownMenu: {
    position: "absolute",
    zIndex: 20,
    top: "calc(100% + 2px)",
    left: 0,
    right: 0,
    background: "#fff",
    border: "1px solid #8a5a12",
    borderRadius: "0 0 8px 8px",
    overflow: "hidden",
    boxShadow: "0 10px 24px rgba(0,0,0,0.12)"
  },

  customDropdownOption: {
    width: "100%",
    border: "none",
    background: "#fff",
    color: "#8a5a12",
    padding: "10px 14px",
    fontWeight: "600",
    textAlign: "left",
    cursor: "pointer"
  },

  customDropdownOptionActive: {
    background: "#f59e0b",
    color: "#fff"
  },

  select: {
    padding: "12px",
    width: "100%",
    marginTop: "10px",
    border: "1px solid #d8d2ca",
    borderRadius: "6px",
    background: "#fff",
    fontWeight: "600"
  },

  btn: {
    flex: 1,
    background: "#f59e0b",
    color: "#fff",
    height: "44px",
    padding: "0 14px",
    border: "none",
    borderRadius: "8px",
    fontWeight: "700",
    cursor: "pointer",
    whiteSpace: "nowrap"
  },

  qtyBtn: {
    width: "26px",
    height: "26px",
    border: "1px solid #999",
    background: "#fff",
    cursor: "pointer"
  },

  qtyText: {
    minWidth: "22px",
    textAlign: "center"
  },

  desc: {
  fontSize: "18px",
  lineHeight: "1.6",
  marginTop: "14px"
},

  primaryBtn: {
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "12px 20px",
    fontWeight: "900",
    cursor: "pointer"
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    alignItems: "center",
    marginBottom: "18px"
  },

  sectionTitle: {
    margin: "4px 0 0",
    fontSize: "24px"
  },

  reviewSection: {
    background: "#fff",
    borderRadius: "12px",
    marginTop: "25px",
    padding: "24px"
  },

  reviewLayout: {
    display: "grid",
    gridTemplateColumns: "1fr 430px",
    gap: "24px",
    alignItems: "start"
  },

  reviewDisplay: {
    minHeight: "220px"
  },

  reviewCount: {
    border: "1px solid #ead7bd",
    color: "#b86f08",
    borderRadius: "999px",
    padding: "8px 12px",
    fontWeight: "900"
  },

  emptyReviews: {
    color: "#6b625b",
    background: "#fbfaf8",
    border: "1px solid #ece7e1",
    borderRadius: "8px",
    padding: "18px",
    minHeight: "170px",
    display: "flex",
    alignItems: "center"
  },

  reviewList: {
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },

  reviewLine: {
    borderBottom: "1px solid #eee7de",
    padding: "8px 0 14px",
    position: "relative"
  },

  reviewLineText: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "20px",
    lineHeight: 1.5
  },

  reviewName: {
    margin: 0,
    fontSize: "18px"
  },

  reviewDate: {
    margin: "5px 0 0",
    color: "#777",
    fontSize: "13px"
  },

  reviewStars: {
    color: "#f59e0b",
    display: "flex",
    gap: "3px",
    whiteSpace: "nowrap"
  },

  reviewComment: {
    lineHeight: 1.7,
    marginTop: "14px",
    color: "#4d4844"
  },

  reviewImage: {
    width: "160px",
    height: "120px",
    objectFit: "cover",
    borderRadius: "8px",
    marginTop: "10px"
  },

  deleteReviewBtn: {
    marginTop: "8px",
    border: "1px solid #fecaca",
    background: "#fff1f1",
    color: "#dc2626",
    borderRadius: "7px",
    padding: "7px 12px",
    fontWeight: "700",
    cursor: "pointer"
  },

  reviewForm: {
    border: "1px solid #ece7e1",
    borderRadius: "10px",
    padding: "18px",
    background: "#fffdf9",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  reviewLocked: {
    border: "1px solid #ece7e1",
    borderRadius: "10px",
    padding: "18px",
    background: "#fffdf9",
    color: "#6b625b",
    lineHeight: 1.6
  },

  reviewFormTitle: {
    margin: 0,
    fontSize: "20px"
  },

  reviewFormGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px"
  },

  starPicker: {
    height: "44px",
    border: "1px solid #d8d2cc",
    borderRadius: "8px",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    padding: "0 10px"
  },

  starButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "20px",
    padding: "4px"
  },

  reviewInput: {
    height: "44px",
    padding: "0 12px",
    border: "1px solid #d8d2cc",
    borderRadius: "8px",
    background: "#fff",
    fontWeight: "800"
  },

  uploadBox: {
    height: "44px",
    border: "1px dashed #caa982",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "9px",
    color: "#b86f08",
    fontWeight: "900",
    cursor: "pointer"
  },

  hiddenFile: {
    display: "none"
  },

  reviewTextarea: {
    minHeight: "150px",
    padding: "14px",
    border: "1px solid #d8d2cc",
    borderRadius: "8px",
    resize: "vertical",
    fontFamily: "inherit",
    lineHeight: 1.6
  },

  reviewPreview: {
    width: "180px",
    height: "140px",
    objectFit: "cover",
    borderRadius: "8px",
    border: "1px solid #e5e7eb"
  },

  reviewButton: {
    alignSelf: "flex-start",
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "12px 22px",
    fontWeight: "900",
    cursor: "pointer"
  }
};

export default ProductDetails;
