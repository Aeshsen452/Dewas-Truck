import React, { useState } from 'react';
import { Button, Calendar, Modal, Select } from 'antd';
import { useDispatch } from 'react-redux';
import { HappyProvider } from '@ant-design/happy-work-theme';

const CustomDateRangePicker = ({ open, setOpen, SelectingCalenderState }) => {
    const [selectedDates, setSelectedDates] = useState([]);
    const dispatch = useDispatch();

    const handleSelect = (date) => {
        const key = date.format('YYYY-MM-DD');
        setSelectedDates((prev) =>
            prev.includes(key) ? prev.filter((d) => d !== key) : [...prev, key]
        );
    };

    const cellRender = (current, info) => {
        if (info.type !== 'date') return info.originNode;

        const key = current.format('YYYY-MM-DD');
        const isSelected = selectedDates.includes(key);

        return (
            <div
                className={`h-full w-full rounded px-1 ${isSelected ? 'bg-blue-600 text-white font-semibold' : ''
                    }`}
            >
                {current.date()}
            </div>
        );
    };

    const handleClose = () => {
        setSelectedDates([])
        setOpen?.(false);
    };

    const customHeaderRender = ({ value, onChange }) => {
        const currentYear = value.year();
        const currentMonth = value.month();

        const yearOptions = Array.from({ length: 21 }, (_, idx) => {
            const year = currentYear - 10 + idx;
            return { label: `${year}`, value: year };
        });

        const monthOptions = value.localeData().monthsShort().map((monthName, idx) => ({
            label: monthName,
            value: idx,
        }));

        return (
            <div className="flex items-center justify-start gap-2 py-2">
                <Select
                    style={{ width: 120 }}
                    value={currentYear}
                    options={yearOptions}
                    onChange={(newYear) => {
                        const next = value.clone().year(newYear);
                        onChange(next);
                    }}
                />
                <Select
                    style={{ width: 120 }}
                    value={currentMonth}
                    options={monthOptions}
                    onChange={(newMonth) => {
                        const next = value.clone().month(newMonth);
                        onChange(next);
                    }}
                />
            </div>
        );
    };
    const handleReset = () => {
        setSelectedDates([])
    }

    const handleOk = () => {
        dispatch(SelectingCalenderState(selectedDates));
        handleClose();
    }


    return (
        <Modal
            title="Select Dates"
            open={open}
            onOk={handleOk}
            onCancel={handleClose}
            destroyOnHidden
            cancelButtonProps={{ style: { display: 'none' } }}
        >
            <div className="p-2">
                {/* {
                    selectedDates.length > 0 &&
                    <p className="mb-3 text-sm">
                        {selectedDates.length ? selectedDates.join(', ') : ''}
                    </p>
                } */}
                {
                    selectedDates.length > 0 &&

                    <HappyProvider>
                        <Button type='primary' color='orange' onClick={handleReset} >Clear All Dates</Button>
                    </HappyProvider>

                }

                <Calendar
                    fullscreen={false}
                    showWeek
                    onSelect={handleSelect}
                    fullCellRender={cellRender}
                    headerRender={customHeaderRender}
                />
            </div>
        </Modal >
    );
};

export default CustomDateRangePicker;

















