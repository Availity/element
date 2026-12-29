import{j as o}from"./iframe-BIOp2dsK.js";import{C as p}from"./RadioGroup-cyXTyr6R.js";import{B as m}from"./index-BXc7-dA2.js";import{P as l}from"./index-ByDZf2qv.js";import{T as n}from"./index-DC_NQxqk.js";import{c as e,d as i}from"./index-Dc6zm9ly.js";import{G as d}from"./index-CB8Tq9H5.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-B8mADhtJ.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-CyYROSdi.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-BpbyXN4I.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-B1dJuP25.js";import"./styled-bIfWbF-p.js";import"./IconButton-C5Z6Iwld.js";import"./memoTheme-CIUgEW7X.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DoXjLN1v.js";import"./useTimeout-DZuqKdld.js";import"./TransitionGroupContext-TpA76NWh.js";import"./useForkRef-DRGlE2H1.js";import"./useEventCallback-BRz9cIOj.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-TGz2B6c2.js";import"./Tooltip-pZ3UPOiC.js";import"./useTheme-aLpOF3G1.js";import"./useSlot-DluasTt1.js";import"./mergeSlotProps-XIpxx79H.js";import"./useControlled-Cycg5H0R.js";import"./getReactElementRef-DZWBURwe.js";import"./Portal-DGkKN7kN.js";import"./utils-cVqIgSov.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-DcORjga3.js";import"./Button-w4lN1K1W.js";import"./Paper-Bq4nlleA.js";import"./Typography-VWOwYhPD.js";import"./index-MVgG_W0q.js";import"./index-CWc4Dg8c.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Bi4QIm5M.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CwPKEN0e.js";import"./formControlState-Dq1zat_P.js";import"./Select-DgYovzjR.js";import"./SelectFocusSourceContext-DIQWIet3.js";import"./Popover-Csq9NBzw.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-Cg9OdGOE.js";import"./debounce-Be36O1Ab.js";import"./Modal-DDp94so4.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-D0HPDMIF.js";import"./Fade-BG_jMIIq.js";import"./List-9lShcC5d.js";import"./createSvgIcon-DuQBhNCY.js";import"./OutlinedInput-C73ibgrU.js";import"./FormHelperText-mJ-3toDP.js";import"./FormControlLabel-CEDi6Zuk.js";import"./Switch-B3d0Tk1P.js";import"./SwitchBase-BHZZK0I9.js";import"./Radio-B9sq09hK.js";import"./RadioGroup-siErTLiB.js";import"./FormGroup-BclAxZOi.js";import"./Stack-yBBiVX6L.js";import"./styled-BctHn2Gd.js";import"./Box-DeNope5w.js";import"./Divider-wvKG7bpV.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-wlyrueWT.js";import"./Container-CsR7zARQ.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledRadioGroupProps) => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledRadioGroup {...args}>
            <FormControlLabel control={<Radio />} label="N/A" value="N/A" />
            <FormControlLabel control={<Radio />} label="Yes" value="Yes" />
            <FormControlLabel control={<Radio />} label="No" value="No" />
          </ControlledRadioGroup>
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledRadioGroup',
    label: 'Radio Group'
  }
}`,...t.parameters?.docs?.source}}};const Eo=["_ControlledRadioGroup"];export{t as _ControlledRadioGroup,Eo as __namedExportsOrder,zo as default};
