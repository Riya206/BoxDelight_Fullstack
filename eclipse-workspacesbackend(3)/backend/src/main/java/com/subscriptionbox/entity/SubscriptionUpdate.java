package com.subscriptionbox.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "subscription_updates")
public class SubscriptionUpdate {

    @Id
    private String id;

    private String action;
    private String actionLabel;
    private String customerEmail;
    private String customerName;
    private String subscriptionId;
    private String boxName;
    private String plan;
    private double price;
    private String nextDelivery;
    private String reason;
    private String resumeDate;
    private String changedDeliveryDate;
    private boolean skipped;
    private String status;
    private String updatedAt;

    public SubscriptionUpdate() {
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }
    public String getActionLabel() { return actionLabel; }
    public void setActionLabel(String actionLabel) { this.actionLabel = actionLabel; }
    public String getCustomerEmail() { return customerEmail; }
    public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public String getSubscriptionId() { return subscriptionId; }
    public void setSubscriptionId(String subscriptionId) { this.subscriptionId = subscriptionId; }
    public String getBoxName() { return boxName; }
    public void setBoxName(String boxName) { this.boxName = boxName; }
    public String getPlan() { return plan; }
    public void setPlan(String plan) { this.plan = plan; }
    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }
    public String getNextDelivery() { return nextDelivery; }
    public void setNextDelivery(String nextDelivery) { this.nextDelivery = nextDelivery; }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
    public String getResumeDate() { return resumeDate; }
    public void setResumeDate(String resumeDate) { this.resumeDate = resumeDate; }
    public String getChangedDeliveryDate() { return changedDeliveryDate; }
    public void setChangedDeliveryDate(String changedDeliveryDate) { this.changedDeliveryDate = changedDeliveryDate; }
    public boolean isSkipped() { return skipped; }
    public void setSkipped(boolean skipped) { this.skipped = skipped; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(String updatedAt) { this.updatedAt = updatedAt; }
}
