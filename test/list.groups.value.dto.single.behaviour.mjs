import { describe, it } from "vitest";
import { expect } from "chai";
import ListGroupsValueDTOSingleBehaviour from "../src/elements/list/select/dto/list.groups.value.dto.single.behaviour.js";

describe("ListGroupsValueDTOSingleBehaviour", function () {
    describe("countItemsInValue", function () {
        it("returns 1 for valid value", function () {
            expect(
                ListGroupsValueDTOSingleBehaviour.countItemsInValue({
                    valueId: 131,
                    groupId: 13,
                })
            ).to.be.equal(1);
        });
        it("returns 0 for empty value", function () {
            expect(
                ListGroupsValueDTOSingleBehaviour.countItemsInValue({})
            ).to.be.equal(0);
        });
        it("returns 0 for undefined value", function () {
            expect(ListGroupsValueDTOSingleBehaviour.countItemsInValue()).to.be.equal(0);
        });
        it("counts zero ids", function () {
            expect(
                ListGroupsValueDTOSingleBehaviour.countItemsInValue({
                    valueId: 0,
                    groupId: 0,
                })
            ).to.be.equal(1);
        });
    });

    describe("initValue", function () {
        it("keeps valid value", function () {
            const value = { valueId: 131, groupId: 13 };
            expect(ListGroupsValueDTOSingleBehaviour.initValue(value)).to.be.equal(value);
        });
        it("returns empty value for undefined", function () {
            expect(ListGroupsValueDTOSingleBehaviour.initValue()).to.be.deep.equal({
                valueId: undefined,
                groupId: undefined,
            });
        });
        it("returns empty value for partial value", function () {
            expect(
                ListGroupsValueDTOSingleBehaviour.initValue({ valueId: 131 })
            ).to.be.deep.equal({ valueId: undefined, groupId: undefined });
        });
    });

    describe("itemInValue", function () {
        it("returns true for matching item", function () {
            expect(
                ListGroupsValueDTOSingleBehaviour.itemInValue(
                    { valueId: 131, groupId: 13 },
                    { valueId: 131, groupId: 13 }
                )
            ).to.be.equal(true);
        });
        it("returns false for different valueId", function () {
            expect(
                ListGroupsValueDTOSingleBehaviour.itemInValue(
                    { valueId: 131, groupId: 13 },
                    { valueId: 132, groupId: 13 }
                )
            ).to.be.equal(false);
        });
        it("returns false for empty value", function () {
            expect(
                ListGroupsValueDTOSingleBehaviour.itemInValue(
                    { valueId: undefined, groupId: undefined },
                    { valueId: 132, groupId: 13 }
                )
            ).to.be.equal(false);
        });
    });

    describe("addItemToValue", function () {
        it("sets ids on value object", function () {
            const value = {};
            ListGroupsValueDTOSingleBehaviour.addItemToValue(value, {
                valueId: 131,
                groupId: 13,
            });
            expect(value).to.be.deep.equal({ valueId: 131, groupId: 13 });
        });
        it("replaces previously set ids", function () {
            const value = { valueId: 131, groupId: 13 };
            ListGroupsValueDTOSingleBehaviour.addItemToValue(value, {
                valueId: 132,
                groupId: 14,
            });
            expect(value).to.be.deep.equal({ valueId: 132, groupId: 14 });
        });
    });

    describe("removeItemFromValue", function () {
        it("keeps item with atLeastOne", function () {
            const value = { valueId: 131, groupId: 13 };
            ListGroupsValueDTOSingleBehaviour.removeItemFromValue(
                value,
                { valueId: 131, groupId: 13 },
                { atLeastOne: true }
            );
            expect(value).to.be.deep.equal({ valueId: 131, groupId: 13 });
        });
    });

    describe("valueAsVariants", function () {
        const variants = [
            { id: 13, variants: [{ id: 131, title: "131" }, { id: 132, title: "132" }] },
        ];
        it("returns variant for valid value", function () {
            expect(
                ListGroupsValueDTOSingleBehaviour.valueAsVariants(
                    { valueId: 132, groupId: 13 },
                    variants
                )
            ).to.be.deep.equal({ id: 132, title: "132" });
        });
        it("returns empty object for empty value", function () {
            expect(
                ListGroupsValueDTOSingleBehaviour.valueAsVariants({}, variants)
            ).to.be.deep.equal({});
        });
    });
});
