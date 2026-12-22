"use client";

import { Pencil } from "@gravity-ui/icons";
import {
  Button,
  Form,
  Input,
  Label,
  Modal,
  TextField,
  useOverlayState,
} from "@heroui/react";
import toast from "react-hot-toast";

export function UpdateFacility({ facility }) {
  const state = useOverlayState();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const updatedData = Object.fromEntries(formData.entries());

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/facilities/${facility._id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      },
    );

    const data = await res.json();

    if (data.modifiedCount > 0) {
      toast.success("Data update successfully");
    }
  };

  return (
    <Modal state={state}>
      <Button variant="secondary" size="sm">
        <Pencil /> Edit
      </Button>

      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-2xl">
            <Modal.CloseTrigger />

            <Modal.Header>
              <Modal.Heading>Update Facility</Modal.Heading>
              <p className="text-sm text-muted">
                Update your facility information.
              </p>
            </Modal.Header>

            <Modal.Body className="max-h-[65vh] overflow-y-auto">
              <Form
                id="update-facility-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <TextField
                  name="name"
                  className="w-full"
                  defaultValue={facility.name}
                  required
                >
                  <Label>Facility Name *</Label>
                  <Input />
                </TextField>

                <TextField
                  name="facility_type"
                  className="w-full"
                  defaultValue={facility.facility_type}
                >
                  <Label>Sport Type *</Label>
                  <Input required />
                </TextField>

                <TextField
                  name="image"
                  className="w-full"
                  defaultValue={facility.image}
                >
                  <Label>Image URL *</Label>
                  <Input type="url" required />
                </TextField>

                <TextField
                  name="location"
                  className="w-full"
                  defaultValue={facility.location}
                >
                  <Label>Location *</Label>
                  <Input required />
                </TextField>

                <TextField
                  name="price_per_hour"
                  className="w-full"
                  defaultValue={facility.price_per_hour}
                >
                  <Label>Price Per Hour *</Label>
                  <Input type="number" required />
                </TextField>

                <TextField
                  name="capacity"
                  className="w-full"
                  defaultValue={facility.capacity}
                >
                  <Label>Capacity *</Label>
                  <Input type="number" required />
                </TextField>

                <TextField
                  name="description"
                  className="w-full md:col-span-2"
                  defaultValue={facility.description}
                >
                  <Label>Description *</Label>
                  <Input required />
                </TextField>
              </Form>
            </Modal.Body>

            <Modal.Footer>
              <Button slot="close" variant="secondary">
                Cancel
              </Button>

              <Button type="submit" form="update-facility-form" color="primary">
                Update Facility
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
