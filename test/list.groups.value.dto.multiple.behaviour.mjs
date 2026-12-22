import { describe, it } from "vitest";
import { expect } from "chai";
import ListGroupsValueDTOMultipleBehaviour from "../src/elements/list/select/dto/list.groups.value.dto.multiple.behaviour.js";
import ListGroupsValueDTOSingleBehaviour from "../src/elements/list/select/dto/list.groups.value.dto.single.behaviour.js";
import ListGroupsValueDTO from "../src/elements/list/select/dto/list.groups.value.dto.js";

describe("ListGroupsValueDTOMultipleBehaviour", function () {
    describe("countItemsInValue", function () {
        it("returns 0 for undefined", function () {
            expect(ListGroupsValueDTOMultipleBehaviour.countItemsInValue()).to.be.equal(0);
        });
        it("returns 0 for empty value", function () {
            expect(ListGroupsValueDTOMultipleBehaviour.countItemsInValue({})).to.be.equal(0);
        });
        it("counts items across groups", function () {
            expect(
                ListGroupsValueDTOMultipleBehaviour.countItemsInValue({ 13: [131, 132], 14: [141] })
            ).to.be.equal(3);
        });
    });

    describe("initValue", function () {
        it("keeps valid value", function () {
            const value = { 13: [131, 132] };
            expect(ListGroupsValueDTOMultipleBehaviour.initValue(value)).to.be.equal(value);
        });
        it("returns empty object for non-array group items", function () {
            expect(ListGroupsValueDTOMultipleBehaviour.initValue({ 13: 131 })).to.be.deep.equal({});
        });
        it("returns empty object for non-string/number items", function () {
            expect(
                ListGroupsValueDTOMultipleBehaviour.initValue({ 13: [{ id: 131 }] })
            ).to.be.deep.equal({});
        });
    });

    describe("itemInValue", function () {
        it("returns true for existing item", function () {
            expect(
                ListGroupsValueDTOMultipleBehaviour.itemInValue({ 13: [131, 132] }, {
                    groupId: 13,
                    valueId: 131,
                })
            ).to.be.equal(true);
        });
        it("returns false for missing valueId", function () {
            expect(
                ListGroupsValueDTOMultipleBehaviour.itemInValue({ 13: [131] }, {
                    groupId: 13,
                    valueId: 132,
                })
            ).to.be.equal(false);
        });
        it("returns false for missing group", function () {
            expect(
                ListGroupsValueDTOMultipleBehaviour.itemInValue({ 13: [131] }, {
                    groupId: 14,
                    valueId: 131,
                })
            ).to.be.equal(false);
        });
    });

    describe("addItemToValue", function () {
        it("creates group on first item", function () {
            const value = {};
            ListGroupsValueDTOMultipleBehaviour.addItemToValue(value, {
                groupId: 13,
                valueId: 131,
            }, {});
            expect(value).to.be.deep.equal({ 13: [131] });
        });
        it("pushes item into existing group", function () {
            const value = { 13: [131] };
            ListGroupsValueDTOMultipleBehaviour.addItemToValue(value, {
                groupId: 13,
                valueId: 132,
            }, {});
            expect(value).to.be.deep.equal({ 13: [131, 132] });
        });
        it("does not duplicate item", function () {
            const value = { 13: [131] };
            ListGroupsValueDTOMultipleBehaviour.addItemToValue(value, {
                groupId: 13,
                valueId: 131,
            }, {});
            expect(value).to.be.deep.equal({ 13: [131] });
        });
        it("replaces group items with onlyOnePerGroup", function () {
            const value = { 13: [131, 132] };
            ListGroupsValueDTOMultipleBehaviour.addItemToValue(value, {
                groupId: 13,
                valueId: 133,
            }, { onlyOnePerGroup: true });
            expect(value).to.be.deep.equal({ 13: [133] });
        });
    });

    describe("removeItemFromValue", function () {
        it("removes item from group", function () {
            const value = { 13: [131, 132] };
            ListGroupsValueDTOMultipleBehaviour.removeItemFromValue(value, {
                groupId: 13,
                valueId: 131,
            }, {});
            expect(value).to.be.deep.equal({ 13: [132] });
        });
        it("clears group which became empty", function () {
            const value = { 13: [131] };
            ListGroupsValueDTOMultipleBehaviour.removeItemFromValue(value, {
                groupId: 13,
                valueId: 131,
            }, {});
            expect(value).to.be.deep.equal({});
        });
        it("keeps last item with atLeastOne", function () {
            const value = { 13: [131] };
            ListGroupsValueDTOMultipleBehaviour.removeItemFromValue(value, {
                groupId: 13,
                valueId: 131,
            }, { atLeastOne: true });
            expect(value).to.be.deep.equal({ 13: [131] });
        });
    });

    describe("selectAll", function () {
        it("adds all variants of all groups", function () {
            const variants = [
                { id: 13, variants: [{ id: 131 }, { id: 132 }] },
                { id: 14, variants: [{ id: 141 }] },
            ];
            const value = {};
            ListGroupsValueDTOMultipleBehaviour.selectAll(variants, value, {});
            expect(value).to.be.deep.equal({ 13: [131, 132], 14: [141] });
        });
    });

    describe("selectNone", function () {
        it("empties value", function () {
            const value = { 13: [131], 14: [141] };
            ListGroupsValueDTOMultipleBehaviour.selectNone([], value, {});
            expect(value).to.be.deep.equal({});
        });
    });

    describe("selectNoneInGroup", function () {
        it("removes only specified group", function () {
            const value = { 13: [131], 14: [141] };
            ListGroupsValueDTOMultipleBehaviour.selectNoneInGroup([], value, 13, {});
            expect(value).to.be.deep.equal({ 14: [141] });
        });
    });
});

describe("ListGroupsValueDTO", function () {
    describe("behaviour", function () {
        it("returns multiple behaviour for multiple option", function () {
            expect(ListGroupsValueDTO.behaviour({ multiple: true })).to.be.equal(
                ListGroupsValueDTOMultipleBehaviour
            );
        });
        it("returns single behaviour otherwise", function () {
            expect(ListGroupsValueDTO.behaviour({})).to.be.equal(
                ListGroupsValueDTOSingleBehaviour
            );
        });
    });

    describe("toggle", function () {
        it("adds item to value when absent", function () {
            const value = {};
            ListGroupsValueDTO.toggle(value, { groupId: 13, valueId: 131 }, { multiple: true });
            expect(value).to.be.deep.equal({ 13: [131] });
        });
        it("removes item from value when present", function () {
            const value = { 13: [131, 132] };
            ListGroupsValueDTO.toggle(value, { groupId: 13, valueId: 131 }, { multiple: true });
            expect(value).to.be.deep.equal({ 13: [132] });
        });
        it("works with single behaviour", function () {
            const value = {};
            ListGroupsValueDTO.toggle(value, { groupId: 13, valueId: 131 }, {});
            expect(value.valueId).to.be.equal(131);
            expect(value.groupId).to.be.equal(13);
        });
    });
});
