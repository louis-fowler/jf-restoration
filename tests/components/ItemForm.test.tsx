import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Item } from "@/lib/items";

// Mock Amplify — not needed for form component tests
vi.mock("@/lib/amplify", () => ({ configureAmplify: vi.fn() }));
vi.mock("@/lib/admin-storage", () => ({
  loadItems: vi.fn(),
  saveItems: vi.fn(),
  uploadItemImage: vi.fn(),
}));

const { default: ItemForm } = await import(
  "@/app/admin/components/ItemForm"
);

const baseItem: Item = {
  id: "test-1",
  slug: "test-item",
  name: "Test Item",
  price: 250,
  sold: false,
  description: "A test item",
  dimensions: [{ label: "Height", value: "500mm" }],
  images: ["https://example.com/img.jpg"],
  category: "Tables",
  tags: ["antique", "rimu"],
};

const defaultProps = {
  open: true,
  item: null,
  saving: false,
  onClose: vi.fn(),
  onSave: vi.fn(),
};

describe("ItemForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows Add Item title when no item is provided", () => {
    render(<ItemForm {...defaultProps} />);
    // DialogTitle renders as h2 — scope to the heading to avoid matching the button
    expect(screen.getByRole("heading", { name: /add item/i })).toBeTruthy();
  });

  it("shows Edit Item title when an item is provided", () => {
    render(<ItemForm {...defaultProps} item={baseItem} />);
    expect(screen.getByRole("heading", { name: /edit item/i })).toBeTruthy();
  });

  it("populates fields from the existing item", () => {
    render(<ItemForm {...defaultProps} item={baseItem} />);
    expect(screen.getByDisplayValue("Test Item")).toBeTruthy();
    expect(screen.getByDisplayValue("test-item")).toBeTruthy();
    expect(screen.getByDisplayValue("Tables")).toBeTruthy();
    expect(screen.getByDisplayValue("250")).toBeTruthy();
  });

  it("auto-generates slug from name", async () => {
    const user = userEvent.setup();
    render(<ItemForm {...defaultProps} />);
    await user.type(screen.getByLabelText(/^name/i), "Rimu Hall Table");
    expect(screen.getByDisplayValue("rimu-hall-table")).toBeTruthy();
  });

  it("disables price field when sold is toggled on", async () => {
    const user = userEvent.setup();
    render(<ItemForm {...defaultProps} />);
    // MUI Switch — accessible via its label text using getByLabelText
    const soldSwitch = screen.getByLabelText(/mark as sold/i);
    await user.click(soldSwitch);
    expect(screen.getByLabelText(/^price \(nzd\)/i)).toBeDisabled();
  });

  it("disables price field when POA is toggled on", async () => {
    const user = userEvent.setup();
    render(<ItemForm {...defaultProps} />);
    const poaSwitch = screen.getByLabelText(/price on application/i);
    await user.click(poaSwitch);
    expect(screen.getByLabelText(/^price \(nzd\)/i)).toBeDisabled();
  });

  it("adds a tag on Enter and displays it as a chip", async () => {
    const user = userEvent.setup();
    render(<ItemForm {...defaultProps} />);
    const tagInput = screen.getByLabelText(/add tag/i);
    await user.type(tagInput, "antique{Enter}");
    expect(screen.getByText("antique")).toBeTruthy();
  });

  it("removes a tag chip when its delete icon is clicked", async () => {
    const user = userEvent.setup();
    render(<ItemForm {...defaultProps} item={baseItem} />);
    // baseItem has tags: ['antique', 'rimu']
    // MUI Chip delete icon is aria-hidden — query by test id
    const chip = screen.getByText("antique").closest(".MuiChip-root")!;
    const deleteIcon = within(chip as HTMLElement).getByTestId("CancelIcon");
    await user.click(deleteIcon);
    expect(screen.queryByText("antique")).toBeNull();
  });

  it("adds a dimension row when Add Dimension is clicked", async () => {
    const user = userEvent.setup();
    render(<ItemForm {...defaultProps} />);
    const before = screen.queryAllByPlaceholderText(/e.g. Height/i).length;
    await user.click(screen.getByRole("button", { name: /add dimension/i }));
    expect(screen.queryAllByPlaceholderText(/e.g. Height/i).length).toBe(before + 1);
  });

  it("calls onSave with correct data when form is submitted", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn().mockResolvedValue(undefined);
    render(<ItemForm {...defaultProps} onSave={onSave} />);

    await user.type(screen.getByLabelText(/^name/i), "New Chair");
    // Submit button is in the DialogActions
    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: /add item/i }));

    expect(onSave).toHaveBeenCalledOnce();
    const [savedItem] = onSave.mock.calls[0];
    expect(savedItem.name).toBe("New Chair");
    expect(savedItem.slug).toBe("new-chair");
  });

  it("submit button is disabled when name is empty", () => {
    render(<ItemForm {...defaultProps} />);
    const dialog = screen.getByRole("dialog");
    const submitBtn = within(dialog).getByRole("button", { name: /add item/i });
    expect(submitBtn).toBeDisabled();
  });

  it("calls onClose when Cancel is clicked", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ItemForm {...defaultProps} onClose={onClose} />);
    await user.click(screen.getByRole("button", { name: /cancel/i }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
