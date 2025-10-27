import React, { useState } from "react";
import { Form, FormGroup, Label, Input, Button, Row, Col, FormFeedback } from "reactstrap";
import { sendUserDetails } from "./API"

export interface UserDetails {
    firstName: string;
    lastName: string;
    email: string;
    doorNumber: string;
    street: string;
    city: string;
    zip: string;
}

interface Props {
    initial?: Partial<UserDetails>;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const zipRegex = /^\d{4,10}$/; // adjust as needed for your region

export default function UserDetailsForm({ initial = {} }: Props) {
    const [data, setData] = useState<UserDetails>({
        firstName: initial.firstName ?? "",
        lastName: initial.lastName ?? "",
        email: initial.email ?? "",
        doorNumber: initial.doorNumber ?? "",
        street: initial.street ?? "",
        city: initial.city ?? "",
        zip: initial.zip ?? "",
    });

    const [errors, setErrors] = useState<Partial<Record<keyof UserDetails, string>>>({});
    const [apiError, setApiError] = useState<string | null>(null);

    const validate = (): boolean => {
        const e: typeof errors = {};
        if (!data.firstName.trim()) e.firstName = "First name is required";
        if (!data.lastName.trim()) e.lastName = "Last name is required";
        if (!emailRegex.test(data.email)) e.email = "Enter a valid email";
        if (!data.doorNumber.trim()) e.doorNumber = "Door number is required";
        if (!data.street.trim()) e.street = "Street / area is required";
        if (!data.city.trim()) e.city = "City is required";
        if (!zipRegex.test(data.zip)) e.zip = "Enter a valid zip/postal code";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleChange = (k: keyof UserDetails) => (ev: React.ChangeEvent<HTMLInputElement>) => {
        setData((d) => ({ ...d, [k]: ev.target.value }));
        setErrors((prev) => ({ ...prev, [k]: undefined }));
    };

    const handleSubmit = async (ev: React.FormEvent) => {
        ev.preventDefault();
        setApiError(null);
        if (!validate()) return;

        try {
            await sendUserDetails(data);
            // success handling (optional): e.g. reset form or show notification
        } catch (err: any) {
            setApiError(err?.message ?? "Request failed");
            console.error("API error:", err);
        }
    };

    const handleReset = () => {
        setData({
            firstName: "",
            lastName: "",
            email: "",
            doorNumber: "",
            street: "",
            city: "",
            zip: "",
        });
        setErrors({});
    };

    return (
        <div className="container">
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Form onSubmit={handleSubmit} noValidate>
                        {apiError && <div className="alert alert-danger">{apiError}</div>}

                        <FormGroup>
                            <Label for="firstName">First name</Label>
                            <Input
                                id="firstName"
                                name="firstName"
                                type="text"
                                value={data.firstName}
                                onChange={handleChange("firstName")}
                                invalid={!!errors.firstName}
                            />
                            {errors.firstName && <FormFeedback>{errors.firstName}</FormFeedback>}
                        </FormGroup>

                        <FormGroup>
                            <Label for="lastName">Last name</Label>
                            <Input
                                id="lastName"
                                name="lastName"
                                type="text"
                                value={data.lastName}
                                onChange={handleChange("lastName")}
                                invalid={!!errors.lastName}
                            />
                            {errors.lastName && <FormFeedback>{errors.lastName}</FormFeedback>}
                        </FormGroup>

                        <FormGroup>
                            <Label for="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={data.email}
                                onChange={handleChange("email")}
                                invalid={!!errors.email}
                            />
                            {errors.email && <FormFeedback>{errors.email}</FormFeedback>}
                        </FormGroup>

                        <fieldset className="border rounded p-3 mt-3">
                            <h5 className="w-auto">Address</h5>

                            <FormGroup>
                                <Label for="doorNumber">Door number</Label>
                                <Input
                                    id="doorNumber"
                                    name="doorNumber"
                                    type="text"
                                    value={data.doorNumber}
                                    onChange={handleChange("doorNumber")}
                                    invalid={!!errors.doorNumber}
                                />
                                {errors.doorNumber && <FormFeedback>{errors.doorNumber}</FormFeedback>}
                            </FormGroup>

                            <FormGroup>
                                <Label for="street">Street / area</Label>
                                <Input
                                    id="street"
                                    name="street"
                                    type="text"
                                    value={data.street}
                                    onChange={handleChange("street")}
                                    invalid={!!errors.street}
                                />
                                {errors.street && <FormFeedback>{errors.street}</FormFeedback>}
                            </FormGroup>

                            <FormGroup>
                                <Label for="city">City</Label>
                                <Input
                                    id="city"
                                    name="city"
                                    type="text"
                                    value={data.city}
                                    onChange={handleChange("city")}
                                    invalid={!!errors.city}
                                />
                                {errors.city && <FormFeedback>{errors.city}</FormFeedback>}
                            </FormGroup>

                            <FormGroup>
                                <Label for="zip">Zip / Postal code</Label>
                                <Input
                                    id="zip"
                                    name="zip"
                                    type="text"
                                    value={data.zip}
                                    onChange={handleChange("zip")}
                                    invalid={!!errors.zip}
                                />
                                {errors.zip && <FormFeedback>{errors.zip}</FormFeedback>}
                            </FormGroup>
                        </fieldset>

                        <div className="d-flex gap-2 mt-3">
                            <Button color="primary" type="submit">
                                Submit
                            </Button>
                            <Button type="button" color="secondary" onClick={handleReset}>
                                Reset
                            </Button>
                        </div>
                    </Form>
                </Col>
            </Row>
        </div>
    );
}
