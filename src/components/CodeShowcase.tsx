'use client'

import { motion } from 'framer-motion'
import { FiCode } from 'react-icons/fi'

export default function CodeShowcase() {
  const codeSnippet = `# ERPNext Custom Script Example
frappe.ui.form.on('Sales Order', {
    refresh: function(frm) {
        // Custom button
        frm.add_custom_button('Process Order', () => {
            frappe.call({
                method: 'custom_app.api.process_order',
                args: { order_id: frm.doc.name },
                callback: (r) => {
                    frappe.msgprint('Order processed!');
                }
            });
        });
    }
});`

  return (
    <section id="code" className="section-container">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Code Quality Matters
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Clean, maintainable, and well-documented code
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="card bg-slate-900 dark:bg-slate-950 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="flex items-center gap-2 ml-4 text-slate-400 text-sm">
                <FiCode />
                <span>custom_script.js</span>
              </div>
            </div>
            <pre className="p-6 overflow-x-auto">
              <code className="text-sm text-green-400 font-mono">{codeSnippet}</code>
            </pre>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
