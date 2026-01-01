
export const STRIPE_RESOURCES_YAML = `
striperesources:
  account:
    business_profile:
      mcc: null
      name: null
      product_description: null
      support_address:
        city: null
        country: null
        line1: null
        line2: null
        postal_code: null
        state: null
      support_email: null
      support_phone: null
      support_url: null
      url: null
      minority_owned_business_designation: null
    business_type: null
    capabilities:
      card_payments: active
      transfers: active
    charges_enabled: false
    controller:
      type: account
    country: US
    created: 1234567890
    default_currency: usd
    details_submitted: false
    email: site@stripe.com
    external_accounts:
      data: []
      has_more: false
      object: list
      url: /v1/accounts/acct_1MWlHDJITzLVzkSm/external_accounts
    future_requirements:
      alternatives: []
      current_deadline: null
      currently_due: []
      disabled_reason: null
      errors: []
      eventually_due: []
      past_due: []
      pending_verification: []
    id: acct_1MWlHDJITzLVzkSm
    metadata: {}
    object: account
    payouts_enabled: false
    requirements:
      alternatives: []
      current_deadline: null
      currently_due:
        - business_profile.product_description
        - business_profile.support_phone
        - business_profile.url
        - external_account
        - tos_acceptance.date
        - tos_acceptance.ip
      disabled_reason: requirements.past_due
      errors: []
      eventually_due:
        - business_profile.product_description
        - business_profile.support_phone
        - business_profile.url
        - external_account
        - tos_acceptance.date
        - tos_acceptance.ip
      past_due: []
      pending_verification: []
    settings:
      bacs_debit_payments:
        display_name: null
        service_user_number: null
      branding:
        icon: null
        logo: null
        primary_color: null
        secondary_color: null
      card_issuing:
        tos_acceptance:
          date: null
          ip: null
      card_payments:
        decline_on:
          avs_failure: true
          cvc_failure: true
        statement_descriptor_prefix: null
        statement_descriptor_prefix_kana: null
        statement_descriptor_prefix_kanji: null
      dashboard:
        display_name: null
        timezone: Etc/UTC
      payments:
        statement_descriptor: null
        statement_descriptor_kana: null
        statement_descriptor_kanji: null
        statement_descriptor_prefix_kana: null
        statement_descriptor_prefix_kanji: null
      payouts:
        debit_negative_balances: true
        schedule:
          delay_days: 2
          interval: daily
        statement_descriptor: null
      sepa_debit_payments: {}
    tos_acceptance:
      date: null
      ip: null
      user_agent: null
    type: standard
  account_link:
    created: 1234567890
    expires_at: 1234567890
    object: account_link
    url: >-
      https://rwashburne-manage-mydev.dev.stripe.me/setup/s/acct_1MWlHDJITzLVzkSm/Ep8ZlYAWJPc0
  apple_pay_domain:
    created: 1234567890
    domain_name: example.com
    id: apwc_1MlLi1JITzLVzkSma2iSMoVr
    livemode: true
    object: apple_pay_domain
  application_fee:
    account: acct_1MWlHDJITzLVzkSm
    amount: 100
    amount_refunded: 0
    application: ca_NWOVPPSIVPD11hXgbABn38xeiYlTnzDZ
    balance_transaction: txn_1MlLhiJITzLVzkSm0tDIM70A
    charge: ch_1Mcd6UJITzLVzkSmp1XIBHoW
    created: 1234567890
    currency: usd
    id: fee_1MlLiCJITzLVzkSmRgPvDzIk
    livemode: false
    object: application_fee
    originating_transaction: null
    refunded: false
    refunds:
      data: []
      has_more: false
      object: list
      url: /v1/application_fees/fee_1MlLiCJITzLVzkSmRgPvDzIk/refunds
    fee_source:
      type: charge
  balance:
    available:
      - amount: 0
        currency: usd
        source_types:
          card: 0
    connect_reserved:
      - amount: 0
        currency: usd
    livemode: false
    object: balance
    pending:
      - amount: 0
        currency: usd
        source_types:
          card: 0
  charge:
    amount: 100
    amount_captured: 0
    amount_refunded: 0
    application: null
    application_fee: null
    application_fee_amount: null
    balance_transaction: txn_1MlLhiJITzLVzkSm0tDIM70A
    billing_details:
      address:
        city: null
        country: null
        line1: null
        line2: null
        postal_code: null
        state: null
      email: null
      name: Jenny Rosen
      phone: null
      tax_id: null
    calculated_statement_descriptor: null
    captured: false
    created: 1234567890
    currency: usd
    customer: null
    description: My First Test Charge (created for API docs)
    disputed: false
    failure_balance_transaction: null
    failure_code: null
    failure_message: null
    fraud_details: {}
    id: ch_1Mcd6UJITzLVzkSmp1XIBHoW
    livemode: false
    metadata: {}
    object: charge
    on_behalf_of: null
    outcome:
      advice_code: null
      network_advice_code: null
      network_decline_code: null
      network_status: null
      reason: null
      seller_message: null
      type: type
    paid: true
    payment_intent: null
    payment_method: card_1Mcd6SJITzLVzkSmqkE2eJHO
    payment_method_details:
      card:
        brand: visa
        checks:
          address_line1_check: null
          address_postal_code_check: null
          cvc_check: pass
        country: US
        exp_month: 8
        exp_year: 2030
        fingerprint: XFO13q66ulrWf0ou
        funding: credit
        installments:
          plan:
            count: null
            interval: null
            type: fixed_count
        last4: '4242'
        mandate: null
        network: visa
        three_d_secure:
          authentication_flow: null
          electronic_commerce_indicator: null
          exemption_indicator: null
          result: null
          result_reason: null
          transaction_id: null
          version: null
        wallet:
          dynamic_last4: null
          type: link
        amount_authorized: null
        authorization_code: null
        network_transaction_id: null
        regulated_status: null
      type: card
    status: succeeded
  checkout.session:
    after_expiration:
      recovery:
        allow_promotion_codes: true
        enabled: true
        expires_at: null
        url: null
    allow_promotion_codes: null
    amount_subtotal: null
    amount_total: null
    automatic_tax:
      enabled: false
      status: null
      liability:
        type: account
      provider: null
    billing_address_collection: null
    cancel_url: 'https://example.com/cancel'
    client_reference_id: null
    consent:
      promotions: null
      terms_of_service: null
    consent_collection:
      payment_method_reuse_agreement:
        position: hidden
      promotions: null
      terms_of_service: null
    created: 1234567890
    currency: null
    custom_fields: []
    custom_text:
      shipping_address:
        message: message
      submit:
        message: message
      after_submit:
        message: message
      after_submit:
        message: message
      terms_of_service_acceptance:
        message: message
    customer: null
    customer_creation: null
    customer_details:
      address:
        city: null
        country: null
        line1: null
        line2: null
        postal_code: null
        state: null
      email: example@example.com
      name: null
      phone: null
      tax_exempt: none
      tax_ids: null
      business_name: null
      individual_name: null
    customer_email: null
    expires_at: 1234567890
    id: cs_test_a1P5YYluaNII2Sw4YvDcqWDVcCaEF88dgjX1R52zahnP5GOEowMj42pzSq
    invoice: null
    invoice_creation:
      enabled: true
      invoice_data:
        account_tax_ids: null
        custom_fields: null
        description: null
        footer: null
        issuer:
          type: account
        metadata: null
        rendering_options:
          amount_tax_display: null
          template: null
    livemode: false
    locale: null
    metadata: {}
    mode: payment
    object: checkout.session
    payment_intent: pi_1Mcd6XJITzLVzkSmwOxqskee
    payment_link: null
    payment_method_collection: null
    payment_method_options: {}
    payment_method_types:
      - card
    payment_status: unpaid
    phone_number_collection:
      enabled: false
    recovered_from: null
    setup_intent: null
    shipping_address_collection:
      allowed_countries:
        - SC
    shipping_cost:
      amount_subtotal: 1555417355
      amount_tax: 1424534716
      amount_total: 1117121693
      shipping_rate: null
    shipping_options: []
    status: open
    submit_type: null
    subscription: null
    success_url: 'https://example.com/success'
    total_details:
      amount_discount: 406046392
      amount_shipping: null
      amount_tax: 1424534716
    url: >-
      https://checkout.stripe.com/pay/c/cs_test_a1P5YYluaNII2Sw4YvDcqWDVcCaEF88dgjX1R52zahnP5GOEowMj42pzSq
    adaptive_pricing:
      enabled: true
    client_secret: null
    collected_information:
      shipping_details:
        address:
          city: null
          country: null
          line1: null
          line2: null
          postal_code: null
          state: null
        name: name
      business_name: null
      individual_name: null
    discounts: null
    payment_method_configuration_details:
      id: obj_123
      parent: null
    permissions:
      update_shipping_details: null
    saved_payment_method_options:
      allow_redisplay_filters: null
      payment_method_remove: null
      payment_method_save: null
    ui_mode: null
    wallet_options: {}
    origin_context: null
    currency_conversion:
      amount_subtotal: 1555417355
      amount_total: 1117121693
      fx_rate: '291452898'
      source_currency: usd
  customer:
    address:
      city: null
      country: null
      line1: null
      line2: null
      postal_code: null
      state: null
    balance: 0
    created: 1234567890
    currency: usd
    default_source: null
    delinquent: false
    description: null
    discount:
      checkout_session: null
      customer: null
      end: null
      id: obj_123
      invoice: null
      invoice_item: null
      object: discount
      promotion_code: null
      start: 109757538
      subscription: null
      subscription_item: null
      source:
        coupon: null
        type: coupon
    email: null
    id: cus_NNNslJKODLsLoG
    invoice_prefix: 1A66DA4
    invoice_settings:
      custom_fields: null
      default_payment_method: null
      footer: null
      rendering_options:
        amount_tax_display: null
        template: null
    livemode: false
    metadata: {}
    name: null
    next_invoice_sequence: 1
    object: customer
    phone: null
    preferred_locales: []
    shipping: {}
    tax_exempt: none
    test_clock: null
  dispute:
    amount: 1000
    balance_transactions: []
    charge: ch_1Mcd6UJITzLVzkSmp1XIBHoW
    created: 1234567890
    currency: usd
    evidence:
      access_activity_log: null
      billing_address: null
      cancellation_policy: null
      cancellation_policy_disclosure: null
      cancellation_rebuttal: null
      customer_communication: null
      customer_email_address: null
      customer_name: null
      customer_purchase_ip: null
      customer_signature: null
      duplicate_charge_documentation: null
      duplicate_charge_explanation: null
      duplicate_charge_id: null
      product_description: null
      receipt: null
      refund_policy: null
      refund_policy_disclosure: null
      refund_refusal_explanation: null
      service_date: null
      service_documentation: null
      shipping_address: null
      shipping_carrier: null
      shipping_date: null
      shipping_documentation: null
      shipping_tracking_number: null
      uncategorized_file: null
      uncategorized_text: null
      enhanced_evidence: {}
    evidence_details:
      due_by: 1680479999
      has_evidence: false
      past_due: false
      submission_count: 0
      enhanced_eligibility: {}
    id: dp_1MlLi1JITzLVzkSmdqrdx0Ir
    is_charge_refundable: true
    livemode: false
    metadata: {}
    object: dispute
    payment_intent: null
    reason: general
    status: warning_needs_response
    enhanced_eligibility_types:
      - visa_compelling_evidence_3
  invoice:
    account_country: US
    account_name: null
    account_tax_ids: null
    amount_due: 1000
    amount_paid: 0
    amount_remaining: 1000
    amount_shipping: 0
    application: null
    attempt_count: 0
    attempted: false
    auto_advance: true
    automatic_tax:
      enabled: false
      status: null
      disabled_reason: null
      liability:
        type: account
      provider: null
    billing_reason: manual
    collection_method: charge_automatically
    created: 1234567890
    currency: usd
    custom_fields: null
    customer: cus_NNNslJKODLsLoG
    customer_address:
      city: null
      country: null
      line1: null
      line2: null
      postal_code: null
      state: null
    customer_email: null
    customer_name: null
    customer_phone: null
    customer_shipping: {}
    customer_tax_exempt: none
    customer_tax_ids: []
    default_payment_method: null
    default_source: null
    default_tax_rates: []
    description: null
    discounts: []
    due_date: 1234567890
    ending_balance: null
    footer: null
    from_invoice:
      action: action
      invoice: invoice
    hosted_invoice_url: null
    id: in_1MlLhvJITzLVzkSmcKw0tIgl
    invoice_pdf: null
    last_finalization_error:
      type: idempotency_error
    latest_revision: null
    lines:
      data:
        - amount: 1000
          currency: usd
          description: My First Invoice Item (created for API docs)
          discount_amounts: []
          discountable: true
          discounts: []
          id: il_1MlLhmJITzLVzkSm90klW90i
          livemode: false
          metadata: {}
          object: line_item
          period:
            end: 1678753626
            start: 1678753626
          quantity: 1
          subscription: null
          invoice: null
          parent:
            invoice_item_details:
              invoice_item: invoice_item
              proration: true
              proration_details:
                credited_items:
                  invoice: invoice
                  invoice_line_items:
                    - invoice_line_items
              subscription: null
            subscription_item_details:
              invoice_item: null
              proration: true
              proration_details:
                credited_items:
                  invoice: invoice
                  invoice_line_items:
                    - invoice_line_items
              subscription: null
              subscription_item: subscription_item
            type: invoice_item_details
          pretax_credit_amounts: null
          pricing:
            type: price_details
            unit_amount_decimal: null
          taxes: null
      has_more: false
      object: list
      url: /v1/invoices/in_1MlLhvJITzLVzkSmcKw0tIgl/lines
    livemode: false
    metadata: {}
    next_payment_attempt: 1234567890
    number: null
    object: invoice
    on_behalf_of: null
    payment_settings:
      default_mandate: null
      payment_method_options:
        acss_debit: {}
        bancontact:
          preferred_language: fr
        card:
          request_three_d_secure: null
        customer_balance:
          funding_type: null
        konbini: {}
        sepa_debit: {}
        us_bank_account: {}
      payment_method_types: null
    period_end: 1234567890
    period_start: 1234567890
    post_payment_credit_notes_amount: 0
    pre_payment_credit_notes_amount: 0
    receipt_number: null
    shipping_cost:
      amount_subtotal: 1555417355
      amount_tax: 1424534716
      amount_total: 1117121693
      shipping_rate: null
    shipping_details: {}
    starting_balance: 0
    statement_descriptor: null
    status: draft
    status_transitions:
      finalized_at: null
      marked_uncollectible_at: null
      paid_at: null
      voided_at: null
    subscription: null
    subtotal: 1000
    subtotal_excluding_tax: 1000
    test_clock: null
    total: 1000
    total_discount_amounts: []
    total_excluding_tax: 1000
    webhooks_delivered_at: 1234567890
    amount_overpaid: 149300825
    automatically_finalizes_at: null
    effective_at: null
    issuer:
      type: account
    parent:
      quote_details:
        quote: quote
      subscription_details:
        metadata: null
        subscription: subscription
      type: quote_details
    rendering:
      amount_tax_display: null
      pdf:
        page_size: null
      template: null
      template_version: null
    total_pretax_credit_amounts: null
    total_taxes: null
  payment_intent:
    amount: 1099
    amount_capturable: 0
    amount_details:
      tip: {}
    amount_received: 0
    application: null
    application_fee_amount: null
    automatic_payment_methods:
      enabled: true
    canceled_at: 1234567890
    cancellation_reason: null
    capture_method: automatic
    client_secret: pi_1Mcd6XJITzLVzkSmwOxqskee_secret_JwlrslN96B4lvG68fs4kDmrmy
    confirmation_method: automatic
    created: 1234567890
    currency: usd
    customer: null
    description: null
    id: pi_1Mcd6XJITzLVzkSmwOxqskee
    last_payment_error:
      type: idempotency_error
    latest_charge: null
    livemode: false
    metadata: {}
    next_action:
      type: type
    object: payment_intent
    on_behalf_of: null
    payment_method: null
    payment_method_options: {}
    payment_method_types:
      - card
    processing:
      type: card
    receipt_email: null
    review: null
    setup_future_usage: null
    shipping: {}
    statement_descriptor: null
    statement_descriptor_suffix: null
    status: requires_payment_method
    transfer_data:
      destination:
        id: obj_123
        object: account
    transfer_group: null
    payment_method_configuration_details:
      id: obj_123
      parent: null
    source: null
    excluded_payment_method_types: null
  subscription:
    application: null
    application_fee_percent: null
    automatic_tax:
      enabled: false
      disabled_reason: null
      liability:
        type: account
    billing_cycle_anchor: 1234567890
    billing_thresholds:
      amount_gte: null
      reset_billing_cycle_anchor: null
    cancel_at: 1234567890
    cancel_at_period_end: false
    canceled_at: 1234567890
    cancellation_details:
      comment: null
      feedback: null
      reason: null
    collection_method: charge_automatically
    created: 1234567890
    currency: usd
    customer: cus_NNNslJKODLsLoG
    days_until_due: null
    default_payment_method: null
    default_source: null
    default_tax_rates: []
    description: null
    ended_at: 1234567890
    id: sub_1MlLi1JITzLVzkSmbGPN6d9R
    items:
      data:
        - billing_thresholds:
            usage_gte: null
          created: 1678753641
          id: si_NWOVO8ZMEsRVpj
          metadata: {}
          object: subscription_item
          price:
            active: true
            billing_scheme: per_unit
            created: 1676675559
            currency: usd
            custom_unit_amount:
              maximum: null
              minimum: null
              preset: null
            id: price_1Mcd6ZJITzLVzkSmwd29pdd3
            livemode: false
            lookup_key: null
            metadata: {}
            nickname: null
            object: price
            product: prod_NNNsbcqAqCJrj2
            recurring:
              interval: month
              interval_count: 1
              usage_type: licensed
              meter: null
              trial_period_days: null
            tax_behavior: unspecified
            tiers_mode: null
            transform_quantity:
              divide_by: 1592560163
              round: down
            type: recurring
            unit_amount: 2000
            unit_amount_decimal: '2000'
          quantity: 1
          subscription: sub_1MlLi1JITzLVzkSmbGPN6d9R
          tax_rates: []
          current_period_end: 976287773
          current_period_start: 1896570518
          discounts:
            - checkout_session: null
              customer: null
              end: null
              id: obj_123
              invoice: null
              invoice_item: null
              object: discount
              promotion_code: null
              start: 109757538
              subscription: null
              subscription_item: null
              source:
                coupon: null
                type: coupon
          plan:
            active: true
            amount: null
            amount_decimal: null
            billing_scheme: tiered
            created: 1028554472
            currency: currency
            id: obj_123
            interval: month
            interval_count: 797691627
            livemode: true
            metadata: null
            meter: null
            nickname: null
            object: plan
            product: null
            tiers_mode: null
            transform_usage:
              divide_by: 1592560163
              round: down
            trial_period_days: null
            usage_type: licensed
          billed_until: null
      has_more: false
      object: list
      url: /v1/subscription_items?subscription=sub_1MlLi1JITzLVzkSmbGPN6d9R
    latest_invoice: null
    livemode: false
    metadata: {}
    next_pending_invoice_item_invoice: 1234567890
    object: subscription
    on_behalf_of: null
    pause_collection:
      behavior: mark_uncollectible
      resumes_at: null
    payment_settings:
      payment_method_options:
        acss_debit: {}
        bancontact:
          preferred_language: fr
        card:
          network: null
          request_three_d_secure: null
        customer_balance:
          funding_type: null
        konbini: {}
        sepa_debit: {}
        us_bank_account: {}
      payment_method_types: null
      save_default_payment_method: null
    pending_invoice_item_interval:
      interval: month
      interval_count: 797691627
    pending_setup_intent: null
    pending_update:
      billing_cycle_anchor: null
      expires_at: 833811170
      subscription_items: null
      trial_end: null
      trial_from_plan: null
    schedule: null
    start_date: 1234567890
    status: active
    test_clock: null
    transfer_data:
      amount_percent: null
      destination:
        id: obj_123
        object: account
    trial_end: 1234567890
    trial_settings:
      end_behavior:
        missing_payment_method: create_invoice
    trial_start: 1234567890
    billing_cycle_anchor_config:
      day_of_month: 1361669285
      hour: null
      minute: null
      month: null
      second: null
    discounts:
      - checkout_session: null
        customer: null
        end: null
        id: obj_123
        invoice: null
        invoice_item: null
        object: discount
        promotion_code: null
        start: 109757538
        subscription: null
        subscription_item: null
        source:
          coupon: null
          type: coupon
    invoice_settings:
      account_tax_ids: null
      issuer:
        type: account
    billing_mode:
      type: classic
      flexible: {}
`;
