"use client";

import { useGroceryStore } from "@/store/useGroceryStore";
import { useGroceryItems } from "@/hooks/useMealPlanner";
import { X, Loader2, ShoppingBag, FileDown } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function GroceryModal() {
  const { isModalOpen, closeModal } = useGroceryStore();
  const { data: items = [], isLoading, toggleMutation } = useGroceryItems();

  if (!isModalOpen) return null;

  const totalItems = items.length;
  const checkedItems = items.filter((item) => item.is_checked).length;
  const progressPercent = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0;

  // 📕 Flawless PDF Export Function
  const handleExportPDF = () => {
    if (items.length === 0) return;

    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    // Brand Header / Title
    doc.setFillColor(23, 49, 36); // #173124 (Dark Green)
    doc.rect(0, 0, 210, 25, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("CookConnect - Grocery List", 14, 16);

    // Subheader Info
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const today = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
    doc.text(`Generated Date: ${today}`, 14, 33);
    doc.text(`Progress: ${checkedItems}/${totalItems} Completed (${progressPercent}%)`, 14, 39);

    // Prepare Data Rows for Table
    const tableRows = items.map((item, index) => [
      index + 1,
      item.ingredient_name,
      item.quantity || "-",
      item.category || "General",
      item.is_checked ? "✓ Bought" : "Pending",
    ]);

    // Render Table
    autoTable(doc, {
      startY: 45,
      head: [["#", "Item Name", "Quantity", "Category", "Status"]],
      body: tableRows,
      headStyles: {
        fillColor: [23, 49, 36],
        textColor: [255, 255, 255],
        fontStyle: "bold",
        fontSize: 10,
      },
      bodyStyles: {
        fontSize: 9.5,
        textColor: [50, 50, 50],
      },
      alternateRowStyles: {
        fillColor: [248, 250, 248],
      },
      columnStyles: {
        0: { cellWidth: 12, halign: "center" },
        1: { cellWidth: 70 },
        2: { cellWidth: 35 },
        3: { cellWidth: 40 },
        4: { cellWidth: 25, halign: "center" },
      },
      didParseCell: (data) => {
        // Green color for bought items
        if (data.section === "body" && data.column.index === 4) {
          if (data.cell.raw === "✓ Bought") {
            data.cell.styles.textColor = [16, 185, 129]; // Emerald
            data.cell.styles.fontStyle = "bold";
          }
        }
      },
    });

    // Save File
    doc.save(`Grocery-List-${new Date().toISOString().split("T")[0]}.pdf`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-zinc-900">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C76D1F]/10 text-[#C76D1F]">
              <ShoppingBag size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#173124] dark:text-white">Generated Grocery List</h3>
              <p className="text-xs text-gray-500 dark:text-zinc-400">
                {checkedItems} of {totalItems} items completed ({progressPercent}%)
              </p>
            </div>
          </div>
          <button onClick={closeModal} className="rounded-full p-2 text-gray-400 hover:bg-gray-200 dark:hover:bg-zinc-800">
            <X size={18} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-gray-100 dark:bg-zinc-800">
          <div className="h-full bg-[#173124] transition-all duration-300 dark:bg-emerald-500" style={{ width: `${progressPercent}%` }} />
        </div>

        {/* Items List */}
        <div className="max-h-[60vh] overflow-y-auto p-6 space-y-3">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-10 text-gray-400">
              <Loader2 className="mb-2 h-8 w-8 animate-spin text-[#173124]" />
              <p className="text-sm">Loading checklist...</p>
            </div>
          ) : items.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-500">No ingredients found in this list.</p>
          ) : (
            items.map((item) => (
              <label key={item.id} className={`flex cursor-pointer items-center justify-between rounded-xl border p-3.5 transition-all ${item.is_checked ? "border-emerald-200 bg-emerald-50/40 dark:border-emerald-950 dark:bg-emerald-900/10" : "border-gray-100 bg-white hover:border-gray-200 dark:border-zinc-800 dark:bg-zinc-900"}`}>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={item.is_checked}
                    onChange={(e) => toggleMutation.mutate({ id: item.id, is_checked: e.target.checked })}
                    className="h-5 w-5 rounded border-gray-300 text-[#173124] focus:ring-[#173124] dark:border-zinc-700"
                  />
                  <span className={`text-sm font-medium ${item.is_checked ? "text-gray-400 line-through dark:text-zinc-500" : "text-zinc-800 dark:text-zinc-200"}`}>
                    {item.ingredient_name}
                  </span>
                </div>
                <span className="text-xs font-semibold rounded-md px-2.5 py-1 bg-gray-100 text-gray-600 dark:bg-zinc-800 dark:text-zinc-400">
                  {item.quantity}
                </span>
              </label>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-100 p-4 dark:border-zinc-800">
          <button
            onClick={handleExportPDF}
            disabled={items.length === 0}
            className="flex items-center gap-1.5 rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800 transition disabled:opacity-50"
          >
            <FileDown size={15} className="text-[#C76D1F]" /> Download PDF
          </button>

          <button onClick={closeModal} className="rounded-xl bg-[#173124] px-6 py-2 text-xs font-semibold text-white hover:bg-[#12271d] transition">
            Done Shopping
          </button>
        </div>
      </div>
    </div>
  );
}